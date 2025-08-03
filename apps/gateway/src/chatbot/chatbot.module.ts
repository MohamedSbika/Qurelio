import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ChatbotService } from './chatbot.service';
import { ChatbotController } from './chatbot.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'CHATBOT_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
          queue: 'chatbot_queue',
          queueOptions: { durable: true },
        },
      },
      {
        name: 'INGESTION_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
          queue: 'ingestion_queue',
          queueOptions: { durable: true },
        },
      },
    ]),
  ],
  controllers: [ChatbotController],
  providers: [ChatbotService],
  exports: [ChatbotService],
})
export class ChatbotModule {}
