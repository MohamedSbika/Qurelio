import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { MailService } from './services/mail.service';
import { Users, UsersSchema } from '../../../../libs/Schemas/user.schema';
import { RefreshToken, RefreshTokenSchema } from '../../../../libs/Schemas/refresh-token.schema';
import { ResetToken, ResetTokenSchema } from '../../../../libs/Schemas/reset-token.schema';
import { UsersController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DatabaseModule } from 'database/database';


@Module({
imports: [  

      DatabaseModule,  
      MongooseModule.forFeature([{ name: Users.name, schema: UsersSchema },
        { name: RefreshToken.name, schema: RefreshTokenSchema },
        { name: ResetToken.name, schema: ResetTokenSchema }]),
        ConfigModule.forRoot({ isGlobal: true }),
        JwtModule.registerAsync({
          global: true,
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: async (configService: ConfigService) => ({
            secret: configService.get<string>('SECRET'),
            signOptions: { expiresIn: '1h' },
          }),
        }),
    // RedisModule.forRootAsync({
    //   imports: [ConfigModule], // Import ConfigModule to use environment variables
    //   useFactory: (configService: ConfigService) => ({
    //     type: 'single', // Specify the Redis connection type
    
    //       url: configService.get<string>('REDIS_URL'), // Redis connection URL from .env
        
    //   }),
    //   inject: [ConfigService], // Inject ConfigService to access environment variables
    // }),
   ],
  
  controllers: [UsersController],
  providers: [UsersService, MailService, JwtService],
})
export class UsersModule {}
