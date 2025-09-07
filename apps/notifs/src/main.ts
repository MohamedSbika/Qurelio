import { NestFactory } from '@nestjs/core';
import { NotifsModule } from './notifs.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import * as dotenv from 'dotenv';
import { Logger, ValidationPipe } from '@nestjs/common';

dotenv.config(); 

async function bootstrap() {
  const app = await NestFactory.create(NotifsModule);
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@rabbitmq:5672'],
      queue: 'notification_queue',
      noAck: false,
      queueOptions: {
        durable: true,
      },
      persistent: true,
    },
  });

  app.useLogger(['log', 'debug', 'error', 'warn']);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );


  await app.startAllMicroservices();

  const port = process.env.NOTIF_PORT || 3010; 
  await app.listen(port);

  const logger = new Logger('Bootstrap');
  logger.log(`🚀 Notification microservice is running on port ${port}`);
  logger.log('Notification microservice is also listening on RabbitMQ');
}
bootstrap();
