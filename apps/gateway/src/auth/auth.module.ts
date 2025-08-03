import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DatabaseModule } from 'database/database';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailService } from 'apps/auth/src/users/services/mail.service';
import { AuthController } from './auth.controller';
import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/roles.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const secret = configService.get<string>('SECRET');
        if (!secret) {
          throw new Error('JWT SECRET is not defined in environment variables');
        }
        return {
          secret: secret,
          signOptions: { expiresIn: '1h' },
        };
      },
    }),
    ClientsModule.register([
      {
        name: 'AUTH_CLIENT',
        transport: Transport.RMQ,
        options: { 
          urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
          queue: 'auth_queue',
          queueOptions: {
            durable: true
          },
        },
      },
    ]),
    DatabaseModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtService, AuthGuard, RoleGuard, MailService],
})
export class AuthModule {}