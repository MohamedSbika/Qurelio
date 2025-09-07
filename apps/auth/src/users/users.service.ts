import { BadRequestException, Inject, Injectable, InternalServerErrorException, NotFoundException, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { createUserDto } from '../../../../libs/dtos/auth/createuser.dto';
import * as bcrypt from 'bcrypt';
import { loginUserDto } from '../../../../libs/dtos/auth/loginuser.dto';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { MailService } from './services/mail.service';
import { nanoid } from 'nanoid';
import { Users } from '../../../../libs/Schemas/user.schema';
import { RefreshToken } from '../../../../libs/Schemas/refresh-token.schema';
import { ResetToken } from '../../../../libs/Schemas/reset-token.schema';
import { Notification } from '../../../../libs/Schemas/notification.schema';
import { isValidObjectId, Model as MongooseModel, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Role } from '../../../../libs/dtos/auth/enums/Role.enum';
import { updateUserDto } from '../../../../libs/dtos/auth/updateUser.dto';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectModel('Users') private readonly userModel: MongooseModel<Users>,
    @InjectModel('RefreshToken') private readonly refreshTokenModel: MongooseModel<RefreshToken>,
    @InjectModel('ResetToken') private readonly resetTokenModel: MongooseModel<ResetToken>,
    @InjectModel('Notification') private readonly notificationModel: MongooseModel<Notification>,
    @Inject('NOTIF_CLIENT') private readonly notifClient: MongooseModel<Notification>,
    private configService: ConfigService,
    private readonly mailService: MailService,
  ) {}

  async onModuleInit() {
    await this.createStaticAdmin();
  }

  private async createStaticAdmin() {
    const adminEmail = this.configService.get<string>('ADMIN_EMAIL');
    const adminPassword = this.configService.get<string>('ADMIN_PASSWORD');

    if (!adminEmail || !adminPassword) {
      console.error('Admin credentials (ADMIN_EMAIL, ADMIN_PASSWORD) not set in environment variables');
      return;
    }

    const existingAdmin = await this.userModel.findOne({ role: Role.Admin });
    if (existingAdmin) {
      console.log('Static admin account already exists:', adminEmail);
      return;
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const adminUser = new this.userModel({
      email: adminEmail,
      firstName: 'Admin',
      lastName: 'User',
      password: hashedPassword,
      role: Role.Admin,
      verified: true,
      isActive: true,
    });

    await adminUser.save();
    console.log('Static admin account created successfully:', adminEmail);
  }


    //////// ******************************************************** ////////////////

  async register(createUserDto: createUserDto, role: Role) {
    if (role === Role.Admin) {
      console.log('Admin registration is not allowed');
      throw new BadRequestException('Cannot register new users as admin');
    }

    const { password, ...rest } = createUserDto;
    const existingUser = await this.userModel.findOne({ email: rest.email });
    if (existingUser) {
      throw new UnauthorizedException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new this.userModel({
      ...rest,
      password: hashedPassword,
      role,
      verified: false,
      isActive: false,
    });

    await newUser.save();
    await this.mailService.sendOtpEmail(rest.email);
    console.log('OTP sent to email:', rest.email);

      // Emit to  microservice notif 
    this.notifClient.emit(
      'user_registered', 
      { userId: newUser._id.toString(), email: rest.email },
    );

    return { message: 'User registered. Please verify your email with the OTP sent.' };
  }

  ///////////////////// ********************************************/////////////////


  async verifyEmail(email: string, otp: string) {
    const isValid = await this.mailService.verifyOtp(email, otp);
    if (!isValid) {
      throw new UnauthorizedException('Invalid OTP');
    }
    const user = await this.userModel.findOne({ email });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userModel.updateOne({ email }, { verified: true });

    return { message: 'Email verified successfully. You can now log in.' };
  }

  async toggleActivation(userId: string, isActive: boolean) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userModel.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.role === Role.Admin) {
      throw new BadRequestException('Cannot modify admin account activation status');
    }

    await this.userModel.updateOne({ _id: userId }, { isActive });
    return { message: `User account ${isActive ? 'activated' : 'deactivated'} successfully` };
  }
  async getAllUsers(): Promise<Users[]> {
    return this.userModel.find().exec();
 
  }

  async getUserCount(): Promise<number> {
    return await this.userModel.countDocuments().exec();
  }
  
  async findUserById(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user ID');
    }
    return this.userModel.findOne({ _id: new Types.ObjectId(id) });
  }

  async login(loginUserDto: loginUserDto) {
    const { email, password } = loginUserDto;
    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (!user.verified) {
      throw new UnauthorizedException('Email not verified');
    }
    if (!user.isActive) {
      throw new UnauthorizedException('Email not active');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials: Password not valid');
    }
    if (!(user._id instanceof Types.ObjectId)) {
      throw new Error('Invalid user ID');
    }
    const token = this.generateJwtToken(email, user.firstName, user.lastName, user.role as Role);
    const refreshToken = uuidv4();
    await this.storeRefreshToken(refreshToken, user._id);
    return { token, refreshToken, role: user.role };
  }

  private generateJwtToken(email: string, firstName: string, lastName: string, role: Role): string {
    const payload = { email, firstName, lastName, role };
    const secret = this.configService.get<string>('SECRET');
    console.log('JWT Secret in Usersservice:', secret); // Debug log
    if (!secret) {
      throw new InternalServerErrorException('JWT secret is not defined');
    }
    const options = { expiresIn: '24h' };
    return jwt.sign(payload, secret, options);
  }

  async storeRefreshToken(token: string, userId: ObjectId) {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 3);

    const refreshTokenEntity = new this.refreshTokenModel({
      token,
      userId,
      expiryDate,
    });

    await refreshTokenEntity.save();
  }

  async refreshTokens(refreshToken: string) {
    const tokenDoc = await this.refreshTokenModel.findOne({
      token: refreshToken,
      expiryDate: { $gt: new Date() },
    });

    if (!tokenDoc) throw new UnauthorizedException('Invalid or expired refresh token');

    const user = await this.userModel.findById(tokenDoc.userId);
    if (!user) throw new UnauthorizedException('User not found');
    await this.refreshTokenModel.deleteMany({ userId: tokenDoc.userId });

    const newAccessToken = this.generateJwtToken(
      user.email,
      user.firstName,
      user.lastName,
      user.role as Role,
    );
    const newRefreshToken = uuidv4();
    await this.storeRefreshToken(newRefreshToken, user._id);

    return { token: newAccessToken, refreshToken: newRefreshToken };
  }

  async changePassword(email: string, oldPassword: string, newPassword: string) {
    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new NotFoundException('User not found...');
    }

    const passwordMatch = await bcrypt.compare(oldPassword, user.password);
    if (!passwordMatch) {
      throw new UnauthorizedException('Wrong credentials');
    }

    const newHashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = newHashedPassword;
    await user.save();
  }

  async forgotPassword(email: string) {
    const user = await this.userModel.findOne({ email });

    if (user) {
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1);
      const resetToken = nanoid(64);
      const resetEntry = new this.resetTokenModel({
        token: resetToken,
        userId: user._id,
        expiryDate,
      });

      try {
        await resetEntry.save();
        await this.mailService.sendPasswordResetEmail(email, resetToken);
      } catch (error) {
        console.error('Error saving reset token:', error);
        throw new InternalServerErrorException('Failed to save reset token');
      }
    }
    return { message: 'If this user exists, they will receive an email' };
  }

  async resetPassword(newPassword: string, resetToken: string) {
    const tokenDoc = await this.resetTokenModel.findOne({
      token: resetToken,
      expiryDate: { $gt: new Date() },
    });

    if (!tokenDoc) {
      throw new UnauthorizedException('Invalid link');
    }

    const user = await this.userModel.findById(tokenDoc.userId);
    if (!user) {
      throw new InternalServerErrorException('User not found');
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    await this.resetTokenModel.deleteOne({ _id: tokenDoc._id });
    return { message: 'Password reset successfully' };
  }

  async logout(userId: string): Promise<{ message: string }> {
    if (!userId) {
      throw new UnauthorizedException('User ID not found');
    }

    const result = await this.refreshTokenModel.deleteOne({ userId });

    if (result.deletedCount === 0) {
      console.log('⚠️ No refresh token found for this user.');
    } else {
      console.log('✅ Refresh token deleted successfully.');
    }

    return { message: 'Logout successful' };
  }


  async getUserDetails(userId: string) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    return this.userModel.findById(userId)
      .select('-password -refreshTokens -resetTokens')
      .orFail(() => new NotFoundException('User not found'));
  }

  async updateUserRole(userId: string, newRole: Role) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    if (newRole === Role.Admin) {
      throw new BadRequestException('Cannot assign admin role through this endpoint');
    }

    const user = await this.userModel.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.role === Role.Admin) {
      throw new BadRequestException('Cannot modify admin roles');
    }

    user.role = newRole;
    await user.save();

    return {
      message: 'User role updated successfully',
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    };
  }
  updateUser(userId: string, updateData: updateUserDto) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    return this.userModel.findByIdAndUpdate(userId, updateData, { new: true })
      .select('-password -refreshTokens -resetTokens')
      .orFail(() => new NotFoundException('User not found'));
  }

  async searchUsers(searchTerm: string) {
    // If the search term is empty, it's better to return an empty array
    if (!searchTerm.trim()) {
        return [];
    }

    const escapedSearchTerm = searchTerm.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');

    const query = {
        $or: [
            { email: { $regex: escapedSearchTerm, $options: 'i' } },
            { firstName: { $regex: escapedSearchTerm, $options: 'i' } },
            { lastName: { $regex: escapedSearchTerm, $options: 'i' } }
        ]
    };

    // No more pagination or filters are needed here
    return this.userModel.find(query)
        .select('-password -refreshTokens -resetTokens')
        .exec();
}
  async deleteUser(userId: string) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userModel.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.role === Role.Admin) {
      throw new BadRequestException('Cannot delete admin account');
    }

    await this.userModel.deleteOne({ _id: userId });
    return { message: 'User deleted successfully' };
  }
}