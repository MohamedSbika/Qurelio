import { Module } from '@nestjs/common';
import { NotifsController } from './notifs.controller';
import { NotifsService } from './notifs.service';
import { NotifsGateway } from './notifs.gateway';

@Module({
  imports: [],
  controllers: [NotifsController],
  providers: [NotifsService, NotifsGateway],
})
export class NotifsModule {}
