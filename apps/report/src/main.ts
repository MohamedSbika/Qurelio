import { NestFactory } from '@nestjs/core';
import { ReportModule } from './report.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
 const app = await NestFactory.createMicroservice<MicroserviceOptions>(ReportModule, {
     transport: Transport.RMQ,
     options: {
       urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
       queue: 'report_queue',
       noAck: true,
       queueOptions: {
         durable: true,
       }, 
       // prefetchCount: 1, 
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
   console.log(process.env.MONGO_URI);
   await app.listen();  
   console.log('Report microservice is listening on RabbitMQ');
   const logger = new Logger('Bootstrap');
   logger.log('Connecting to RabbitMQ...');
   
}
bootstrap();
