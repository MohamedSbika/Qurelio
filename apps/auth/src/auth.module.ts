import { Module } from '@nestjs/common';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { DatabaseModule } from 'database/database';
import path from 'path';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true

     }),

    DatabaseModule,
    UsersModule,
    
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
