import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Req,
  UnauthorizedException,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Headers,
  Query,
  BadRequestException,
  Delete,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { createUserDto } from 'apps/auth/src/users/dtos/createuser.dto';
import { VerifyEmailDto } from 'apps/auth/src/users/dtos/verifyEmail.dto';
import { loginUserDto } from 'apps/auth/src/users/dtos/loginuser.dto';
import { RefreshTokenDto } from 'apps/auth/src/users/dtos/refresh-token.dto';
import { ForgetPasswordDto } from 'apps/auth/src/users/dtos/forget-password.dto';
import { ResetPasswordDto } from 'apps/auth/src/users/dtos/reset-password.dto';
import { ChangePasswordDto } from 'apps/auth/src/users/dtos/changePassword.dto';
import { ActivationDto } from 'apps/auth/src/users/dtos/activation.dto';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Role } from 'apps/auth/src/enums/Role.enum';
import { Roles } from 'apps/auth/src/roles.decorator';
import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/roles.guard';
import { updateUserDto } from 'apps/auth/src/users/dtos/updateUser.dto';

@Controller('users')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register_Employee')
  @UsePipes(ValidationPipe)
  async registerEmployee(@Body() createUserDto: createUserDto) {
    return this.authService.registerEmployee(createUserDto);
  }


  @Post('register_Quality_Manager')
  @UsePipes(ValidationPipe)
  async registerQualityManager(@Body() createUserDto: createUserDto) {
    return this.authService.registerQualityManager(createUserDto);
  }

  @Post('register_Auditor')
  @UsePipes(ValidationPipe)
  async registerAuditor(@Body() createUserDto: createUserDto) {
    return this.authService.registerAuditor(createUserDto);
  }
  @Post('register_Tech_Manager')
  @UsePipes(ValidationPipe) 
  async registerTechManager(@Body() createUserDto: createUserDto) {
    return this.authService.registerTechManager(createUserDto);
  }
  @Post('register_Top_Management')
  @UsePipes(ValidationPipe)
  async registerTopManagement(@Body() createUserDto: createUserDto) {
    return this.authService.registerTopManagement(createUserDto);
  }

  @Post('verify-email')
  async verifyEmail(@Body() verifyEmailDto: VerifyEmailDto) {
    return this.authService.verifyEmail(verifyEmailDto);
  }
 @Get('search')
@ApiOperation({ summary: 'Search users by a search term' })
async searchUsers(@Query('q') searchTerm: string) {
  // Add a check to prevent sending empty requests to the microservice
  if (!searchTerm) {
    return [];
  }
  return this.authService.searchUsers(searchTerm);
}
 
@Get('get-all')
 @UseGuards(AuthGuard, RoleGuard)
 @Roles(Role.Admin)
async getAllUsers() {
  return this.authService.getAllUsers();
}
@Get('count')
// @UseGuards(AuthGuard, RoleGuard)
// @Roles(Role.Admin, Role.QualityManager, Role.Auditor, Role.Employee)
async getUserCount() {
const count = await this.authService.getUserCount();
    return { totalUsers: count };}

  @Get(':id')
  @UseGuards(AuthGuard)
  async getUserById(@Param('id') id: string) {
    return this.authService.getUserById(id.toString());
  }

  @Post('login')
  async login(@Body() loginUserDto: loginUserDto) {
    return this.authService.login(loginUserDto);
  }

  @Post('refresh')
  async refreshTokens(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshTokenDto);
  }

  @Put('change-password')
  async changePassword(@Body() changePasswordDto: ChangePasswordDto, @Req() req) {
    return this.authService.changePassword(changePasswordDto);
  }

  @Post('forget-password')
  async forgotPassword(@Body() forgotPasswordDto: ForgetPasswordDto) {
    return this.authService.forgotPassword(forgotPasswordDto);
  }

  @Post('reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto);
  }

  @Post('logout')
  async logout(@Headers('authorization') authHeader: string) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token not provided or invalid format');
    }

    const token = authHeader.slice(7);
    return this.authService.logout(token);
  }



 

  // @Get(':id')
  // @ApiOperation({ summary: 'Get user details' })
  // async getUserDetails(@Param('id') userId: string) {
  //   return this.authService.getUserDetails(userId);
  // }

  @Put(':id/role')
  @ApiOperation({ summary: 'Update user role' })
  async updateUserRole(
    @Param('id') userId: string,
    @Body('role') newRole: Role
  ) {
    return this.authService.updateUserRole(userId, newRole);
  }

  @Put(':id/toggle-activation')
  @ApiOperation({ summary: 'Toggle user activation status' })
  async toggleUserActivation(
    @Param('id') userId: string,
    @Body('isActive') isActive: boolean
  ) {
    return this.authService.toggleActivation(userId, isActive);
  }

  // @Get('test-auth')
  // @UseGuards(AuthGuard)
  // testAuth(@Req() req) {
  //   return {
  //     user: req.user,
  //     headers: req.headers
  //   };
  //}
  @Put(':id')
  @ApiOperation({ summary: 'Update user details' })
  async updateUser(
    @Param('id') userId: string,
    @Body() updateUserDto: updateUserDto
  ) {
    return this.authService.updateUser(userId, updateUserDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  async deleteUser(@Param('id') userId: string) {
    return this.authService.deleteUser(userId);
  }
}