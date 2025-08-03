import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class loginUserDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(8)
  password: string;
}
