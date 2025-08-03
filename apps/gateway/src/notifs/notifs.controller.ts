import { Controller } from '@nestjs/common';
import { NotifsService } from './notifs.service';

@Controller('notifs')
export class NotifsController {
  constructor(private readonly notifsService: NotifsService) {}
}
