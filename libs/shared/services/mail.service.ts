import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as otpGenerator from 'otp-generator';
import { ConfigService } from '@nestjs/config';
import * as dotenv from 'dotenv';
dotenv.config();

@Injectable()
export class MailService {
  private otpStorage: Map<string, { otp: string; expiresAt: number }> = new Map();
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService,
    
  ) {
    console.log({
      host: this.configService.get<string>('EMAIL_HOST'),
      port: this.configService.get<number>('EMAIL_PORT'),
      user: this.configService.get<string>('EMAIL_USER'),
      pass: this.configService.get<string>('EMAIL_PASS'),
    });
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('EMAIL_HOST'),
      port: this.configService.get<number>('EMAIL_PORT'),
      secure: false,
      auth: {
        user: this.configService.get<string>('EMAIL_USER'),
        pass: this.configService.get<string>('EMAIL_PASS'),
      },
    });
    this.transporter.verify((error, success) => {
      if (error) {
        console.error('Transporter verification failed:', error);
      } else {
        console.log('Transporter is ready to send emails');
      }
    });
    
  }

  generateOtp(email: string): string {
    const otp = otpGenerator.generate(6, {
      digits: true,
      lowerCaseAlphabets: false,
      upperCaseAlphabets: false,
      specialChars: false,
    });

    const expiry = this.configService.get<number>('OTP_EXPIRY')|| 3600; // default 5 mins
    const expiresAt = Date.now() + expiry * 1000;
    this.otpStorage.set(email, { otp, expiresAt });

    return otp;
  }

  async sendOtpEmail(email: string): Promise<string> {
    const otp = this.generateOtp(email);
    try {
      await this.transporter.sendMail({
        from: this.configService.get<string>('EMAIL_USER'),
        to: email,
        subject: 'Your OTP Code',
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          
          <!-- Company Logo -->
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR32lMV75Cy9AbduUZUyOcH8SWOOguW4kN2JQ&s" alt="Company Logo" style="width: 120px; height: auto;">
          </div>
  
          <h2 style="color: #333; text-align: center;">🔐 Verify Your Email</h2>
          
          <p style="text-align: center;">Thank you for registering! 🎉<br>To complete your registration, please use the following verification code:</p>
          
          <div style="background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 26px; font-weight: bold; letter-spacing: 5px; margin: 20px 0; border-radius: 5px;">
            ${otp}
          </div>
          
          <p style="text-align: center;">⏳ This code will expire in 1 hour.</p>
          
          <p style="font-size: 14px; color: #777; text-align: center;">If you did not request this registration, please ignore this email. </p>
        </div>
      `,
    
      });

      console.log('OTP email sent successfully to:', email);
    return otp;
  } catch (error) {
    console.error('Error sending OTP email:', {
      message: error.message,
      code: error.code,
      response: error.response,
      stack: error.stack,
    });
    throw new Error('Failed to send OTP email. Please try again later.');
  }
  }


  async verifyOtp(email: string, otp: string): Promise<boolean> {
    const storedOtp = this.otpStorage.get(email);

    if (!storedOtp || storedOtp.otp !== otp || storedOtp.expiresAt < Date.now()) {
      return false;
    }

    this.otpStorage.delete(email); 
    return true;
  }
  async sendPasswordResetEmail(email: string, token: string) {
    const resetLink = `http://localhost:3001/users/reset-password?token=${token}`;
    const mailOptions = {
      from: this.configService.get<string>('EMAIL_USER'),
      to: email,
      subject: 'Password Reset Request',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          
          <!-- Company Logo -->
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR32lMV75Cy9AbduUZUyOcH8SWOOguW4kN2JQ&s" alt="Company Logo" style="width: 120px; height: auto;">
          </div>
  
          <h2 style="color: #333; text-align: center;">🔐 Reset Your Password </h2>
          
          <p style="text-align: center;">You forgot your password! 🎉<br>Use this token to create another one!</p>
          
          <div style="background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 26px; font-weight: bold; letter-spacing: 5px; margin: 20px 0; border-radius: 5px;">
            ${resetLink}
          </div>
          
          <p style="text-align: center;">⏳ This code will expire in 1 hour.</p>
          
          <p style="font-size: 14px; color: #777; text-align: center;">If you did not request this registration, please ignore this email. </p>
        </div>
      `,
    };

    await this.transporter.sendMail(mailOptions);
  }
}