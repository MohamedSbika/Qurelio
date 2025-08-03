import { Module } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { DocumentsController } from './documents.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AzureStorageService } from 'libs/shared/azure-blob.service';
import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/roles.guard';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'REPORT_SERVICE', // Injection token
        transport: Transport.RMQ,
        options: {
          urls: [
            process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672',
          ],
          queue: 'report_queue', // The queue name must match the microservice
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [DocumentsController],
  providers: [
    DocumentsService,
    AzureStorageService,
    AuthGuard,
    RoleGuard , JwtService// Assuming this is a shared service for Azure Blob Storage
  ],
})
export class DocumentsModule {}
