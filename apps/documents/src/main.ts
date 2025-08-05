import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger, ValidationPipe } from '@nestjs/common';
import * as dotenv from 'dotenv';
import { FileModule } from './documents.module';
dotenv.config(); // Load environment variables from .env file

async function bootstrap() {

  const app = await NestFactory.create(FileModule);
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'], // RabbitMQ server
      queue: 'report_queue', // Queue name for RabbitMQ
      noAck: false,
      queueOptions: {
        durable: true,
      }, 
      //prefetchCount: 1, 
      persistent: true,
    
    },
  });

  app.useLogger(['log', 'debug', 'error', 'warn']);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: {
        enableImplicitConversion: true, // <- This line here
      },
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  console.log(process.env.MONGO_URI);
  // Use the microservice transport instead of an HTTP listener
   await app.startAllMicroservices();

  // 4. Start the HTTP server on a specific port
  const port = process.env.DOCUMENTS_PORT || 3005; // Use an environment variable
  await app.listen(port);
  console.log('Documentation microservice is listening on RabbitMQ');
  const logger = new Logger('Bootstrap');
  logger.log('Connecting to RabbitMQ...');

}

bootstrap();
