import { Controller, Get } from '@nestjs/common';
import { NotifsService } from './notifs.service';

@Controller()
export class NotifsController {
  constructor(private readonly notifsService: NotifsService) {}

  @Get()
  getHello(): string {
    return this.notifsService.getHello();
  }
}
