import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { createUserDto } from 'libs/dtos/auth/createuser.dto';
import { firstValueFrom } from 'rxjs';
import { ClientProxy } from '@nestjs/microservices';
import { ResetPasswordDto } from 'libs/dtos/auth/reset-password.dto';
import { ForgetPasswordDto } from 'libs/dtos/auth/forget-password.dto';
import { ChangePasswordDto } from 'libs/dtos/auth/changePassword.dto';
import { RefreshTokenDto } from 'libs/dtos/auth/refresh-token.dto';
import { loginUserDto } from 'libs/dtos/auth/loginuser.dto';
import { VerifyEmailDto } from 'libs/dtos/auth/verifyEmail.dto';
import { Role } from 'libs/dtos/auth/enums/Role.enum';
import { Users } from 'libs/Schemas/user.schema';
import { ActivationDto } from 'libs/dtos/auth/activation.dto';
import { JwtService } from '@nestjs/jwt';
import { updateUserDto } from 'libs/dtos/auth/updateUser.dto';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_CLIENT') private authClient: ClientProxy,
private jwtService: JwtService) {}

  async registerEmployee(createUserDto: createUserDto): Promise<Users> {
    return firstValueFrom(this.authClient.send({ cmd: 'register_employee' }, createUserDto));
  }

  async registerAdmin(createUserDto: createUserDto): Promise<Users> {
    return firstValueFrom(this.authClient.send({ cmd: 'register_admin' }, createUserDto));
  }

  async registerQualityManager(createUserDto: createUserDto): Promise<Users> {
    return firstValueFrom(this.authClient.send({ cmd: 'register_QualityManager' }, createUserDto));
  }

  async registerAuditor(createUserDto: createUserDto): Promise<Users> {
    return firstValueFrom(this.authClient.send({ cmd: 'register_Auditor' }, createUserDto));
  }

  async registerTechManager(createUserDto: createUserDto): Promise<Users> {
    return firstValueFrom(this.authClient.send({ cmd: 'register_tech_manager' }, createUserDto));
  }

  async registerTopManagement(createUserDto: createUserDto): Promise<Users> {
    return firstValueFrom(this.authClient.send({ cmd: 'register_top_management' }, createUserDto));
  }

  async verifyEmail(verifyEmailDto: VerifyEmailDto) {
    return firstValueFrom(this.authClient.send({ cmd: 'verify_email' }, verifyEmailDto));
  }

  async getAllUsers() {
    try {
      const response = await firstValueFrom(
        this.authClient.send({ cmd: 'get_all_users' }, {})
      );
      
      if (!response) {
        throw new NotFoundException('No users found');
      }
      
      return response;
    } catch (error) {
      console.error('Error fetching all users:', error);
      throw error;
    }
  }

  async getUserCount() {
    return firstValueFrom(this.authClient.send({ cmd: 'get_user_count' }, {}));
  }

  async getUserById(id: string) {
    return firstValueFrom(this.authClient.send({ cmd: 'get_user_by_id' }, id));
  }

  async login(loginUserDto: loginUserDto) {
    return firstValueFrom(this.authClient.send({ cmd: 'login_user' }, loginUserDto));
  }

  async refreshTokens(refreshTokenDto: RefreshTokenDto) {
    return firstValueFrom(this.authClient.send({ cmd: 'refresh_tokens' }, refreshTokenDto.refreshToken));
  }

  async changePassword(changePasswordDto: ChangePasswordDto) {
    return firstValueFrom(
      this.authClient.send({ cmd: 'change_password' }, changePasswordDto),
    );
  }

  async forgotPassword(forgotPasswordDto: ForgetPasswordDto) {
    console.log('Sending forgot password request to auth service');
    return firstValueFrom(this.authClient.send({ cmd: 'forget_password' }, forgotPasswordDto.email));
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    return firstValueFrom(this.authClient.send({ cmd: 'reset_password' }, resetPasswordDto));
  }

  async logout(token: string) {
    return firstValueFrom(this.authClient.send({ cmd: 'logout' }, { token }));
  }

  async searchUsers(searchTerm: string) {
    return firstValueFrom(
      this.authClient.send({ cmd: 'search_users' }, searchTerm)
    );
}

  async getUserDetails(userId: string) {
    return firstValueFrom(
      this.authClient.send({ cmd: 'get_user_details' }, userId)
    );
  }

  async updateUserRole(userId: string, newRole: Role) {
    return firstValueFrom(
      this.authClient.send({ cmd: 'update_user_role' }, {
        userId,
        newRole
      })
    );
  }

  async toggleActivation(userId: string, isActive: boolean) {
    return firstValueFrom(
      this.authClient.send({ cmd: 'toggle_activation' }, {
        userId,
        isActive
      })
    );
  }

  async updateUser(
    userId: string,
    updateData: updateUserDto
  ) {
    return firstValueFrom(
      this.authClient.send({ cmd: 'update_user' }, {
        userId,
        updateData
      })
    );
  }

  async deleteUser(userId: string) {
    return firstValueFrom(this.authClient.send({ cmd: 'delete_user' }, userId));  
  }
  }