import { Controller } from '@nestjs/common';
import { NotifsService } from './notifs.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class NotifsController {
  constructor(private readonly notifsService: NotifsService) {}


  @MessagePattern('send_notification')
  async handleSendNotification(data: { to: string; subject: string; message: string }) {
    await this.notifsService.sendNotification(data.to, data.subject, data.message);
    return { message: 'Notification sent' };
  }
}
