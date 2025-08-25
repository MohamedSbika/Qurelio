import { BadRequestException, Controller, UnauthorizedException, UseGuards } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { Role } from '../../../../libs/dtos/auth/enums/Role.enum';
import { createUserDto } from '../../../../libs/dtos/auth/createuser.dto';
import { updateUserDto } from '../../../../libs/dtos/auth/updateUser.dto';


@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern({ cmd: 'register_employee' })
  registerEmployee(createUserDto: createUserDto) {
    return this.usersService.register(createUserDto, Role.Employee);
  }

  @MessagePattern({ cmd: 'register_QualityManager' })
  registerQualityManager(createUserDto: createUserDto) {
    return this.usersService.register(createUserDto, Role.QualityManager);
  }

  @MessagePattern({ cmd: 'register_Auditor' })
  registerAuditor(createUserDto: createUserDto) {
    return this.usersService.register(createUserDto, Role.Auditor);
  }

  @MessagePattern({ cmd: 'register_tech_manager' })
  registerTechManager(createUserDto: createUserDto) {
    return this.usersService.register(createUserDto, Role.TechManager);
  }

  @MessagePattern({ cmd: 'register_top_management' })
  registerTopManagement(createUserDto: createUserDto) {
    return this.usersService.register(createUserDto, Role.TopManagement);
  }
    
  @MessagePattern({ cmd: 'verify_email' })
  verifyEmail({ email, otp }: { email: string; otp: string }) {
    return this.usersService.verifyEmail(email, otp);
  }
  @MessagePattern({ cmd: 'get_all_users' })
  getAllUsers() {
    return this.usersService.getAllUsers();
  }
  @MessagePattern({cmd:'get_user_count'})
  async handleGetUserCount() {
    return await this.usersService.getUserCount();
  }

  @MessagePattern({ cmd: 'get_user_by_id' })
  findUserById(id: string) {
    return this.usersService.findUserById(id);
  }

  @MessagePattern({ cmd: 'login_user' })
  login(data: any) {
    return this.usersService.login(data);
  }

  @MessagePattern({ cmd: 'refresh_tokens' })
  refreshTokens(refreshToken: string) {
    return this.usersService.refreshTokens(refreshToken);
  }

  @MessagePattern({ cmd: 'change_password' })
  changePassword({ email, oldPassword, newPassword }: any) {
    return this.usersService.changePassword(email, oldPassword, newPassword);
  }

  @MessagePattern({ cmd: 'forget_password' })
  forgotPassword(email: string) {
    return this.usersService.forgotPassword(email);
  }

  @MessagePattern({ cmd: 'reset_password' })
  resetPassword({ newPassword, resetToken }: any) {
    return this.usersService.resetPassword(newPassword, resetToken);
  }

  @MessagePattern({ cmd: 'logout' })
  async logout(@Payload() data: { token: string; userId: string }) {
    console.log('📢 Requête de logout reçue avec userId:', data.userId);
    if (!data.userId) {
      throw new UnauthorizedException('User ID not found');
    }
    return this.usersService.logout(data.userId);
  }

  
  @MessagePattern({ cmd: 'toggle_activation' })
  async toggleActivation(@Payload() data: { userId: string; isActive: boolean; token: string }) {
    const { userId, isActive } = data;
    if (!userId || typeof isActive !== 'boolean') {
      throw new BadRequestException('userId and isActive (boolean) are required');
    }
    return this.usersService.toggleActivation(userId, isActive);
  }

  @MessagePattern({ cmd: 'get_user_details' })
  getUserDetails(@Payload() userId: string) {
    return this.usersService.getUserDetails(userId);
  }

  
  @MessagePattern({ cmd: 'update_user_role' })
  updateUserRole(@Payload() data: { userId: string; newRole: Role }) {
    return this.usersService.updateUserRole(data.userId, data.newRole);
  }

  
  @MessagePattern({ cmd: 'search_users' })
searchUsers(@Payload() searchTerm: string) {
  return this.usersService.searchUsers(searchTerm);
}

  @MessagePattern({ cmd: 'update_user' })
  updateUser(@Payload() data: { userId: string; updateData: updateUserDto }) {
    return this.usersService.updateUser(data.userId, data.updateData);
  }
  @MessagePattern({ cmd: 'delete_user' })
  deleteUser(@Payload() userId: string) {
    return this.usersService.deleteUser(userId);
  }
}