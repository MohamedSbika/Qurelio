import { Module } from '@nestjs/common';
import { NotifsController } from './notifs.controller';
import { NotifsService } from './notifs.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailService } from 'apps/auth/src/users/services/mail.service';

@Module({
  imports: [ConfigModule],
  controllers: [NotifsController],
  providers: [NotifsService, MailService, ConfigService],
  exports: [NotifsService],
})
export class NotifsModule {}
