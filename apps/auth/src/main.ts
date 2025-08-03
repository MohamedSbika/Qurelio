// apps/auth/src/main.ts

import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger, ValidationPipe } from '@nestjs/common';
import * as dotenv from 'dotenv';
import { AuthModule } from './auth.module';

dotenv.config(); // Load environment variables from .env file

async function bootstrap() {
  // 1. Create a standard NestJS application instance (for HTTP)
  const app = await NestFactory.create(AuthModule);

  // 2. Connect the RabbitMQ microservice transport
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
      queue: 'auth_queue',
      noAck: false,
      queueOptions: {
        durable: true,
      },
      persistent: true,
    },
  });

  // Apply global pipes, loggers, etc. to the HTTP app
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

  // 3. Start all microservices
  await app.startAllMicroservices();

  // 4. Start the HTTP server on a specific port
  const port = process.env.AUTH_PORT || 3002; // Use an environment variable
  await app.listen(port);

  const logger = new Logger('Bootstrap');
  logger.log(`🚀 Auth microservice is running on port ${port}`);
  logger.log('Auth microservice is also listening on RabbitMQ');
}

bootstrap();