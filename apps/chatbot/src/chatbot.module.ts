import { Module } from '@nestjs/common';
import { ChatbotController } from './chatbot.controller';
import { ChatbotService } from './chatbot.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
          { 
            name: 'CHATBOT_SERVICE',
            transport: Transport.RMQ,
            options: {
              urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
              queue: 'chatbot_queue',
              queueOptions: { durable: true },
              noAck: false,
            },
            
          },
          { 
            name: 'INGESTION_SERVICE',
            transport: Transport.RMQ,
            options: {
              urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
              queue: 'ingestion_queue',
              queueOptions: { durable: true },
              noAck: false,
            },
            
          },
        ]),
  ],
  controllers: [ChatbotController],
  providers: [ChatbotService],
})
export class ChatbotModule {}
