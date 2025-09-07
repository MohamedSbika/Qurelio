import { Module } from '@nestjs/common';
import { NotifsController } from './notifs.controller';
import { NotifsService } from './notifs.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
        ClientsModule.register([
              {
                name: 'NOTIF_CLIENT',
                transport: Transport.RMQ,
                options: {
                  urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                  queue: 'notification_queue',
                  queueOptions: { durable: true },
                  
                },
              },
            ]),
  ],
  controllers: [NotifsController],
  providers: [NotifsService],
})
export class NotifsModule {}
