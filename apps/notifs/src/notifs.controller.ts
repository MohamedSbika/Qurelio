import { Controller, Get } from '@nestjs/common';
import { NotifsService } from './notifs.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class NotifsController {
  constructor(private readonly notifsService: NotifsService) {}

  @MessagePattern({ cmd: 'notification' })
  async handleNotificationMessage(data: { userId: string }) {
    return this.notifsService.getNotificationsByUserId(data.userId);
  }

  @MessagePattern({ cmd: 'user_registered' }) // <- nouvel event
  async handleUserRegistered(data: { userId: string; email: string }) {
    return this.notifsService.createAdminNotification(data);
  }
}
