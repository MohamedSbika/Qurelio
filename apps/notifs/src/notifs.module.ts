import { Module } from '@nestjs/common';
import { NotifsController } from './notifs.controller';
import { NotifsService } from './notifs.service';
import { NotifsGateway } from './notifs.gateway';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DatabaseModule } from 'database/database';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificationSchema } from 'libs/Schemas/notification.schema';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([{ name: 'Notification', schema: NotificationSchema }]),    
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
      ClientsModule.register([
          {
            name: 'AUTH_CLIENT',
            transport: Transport.RMQ,
            options: {
              urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
              queue: 'auth_queue',
              queueOptions: { durable: true },
              
            },
          },
        ])
  ],
  controllers: [NotifsController],
  providers: [NotifsService, NotifsGateway],
})
export class NotifsModule {}
