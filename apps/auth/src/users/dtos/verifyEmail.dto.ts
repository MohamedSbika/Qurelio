import { IsEmail, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class VerifyEmailDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsString()
  @Length(6, 6) // Ensure OTP is exactly 6 characters
  otp: string;




}