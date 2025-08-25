import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AzureStorageService } from 'libs/shared/azure-blob.service'; // Shared service from report microservice
import { DatabaseModule } from 'database/database'; // Shared database module
import { FileSchema } from '../../../libs/Schemas/document.schema';
import { FileController } from './documents.controller';
import { FileService } from './documents.service';
import { Users, UsersSchema } from 'libs/Schemas/user.schema';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([{ name: File.name, schema: FileSchema },
      { name: Users.name, schema: UsersSchema }
    ]),
    ClientsModule.register([
      {
        name: 'REPORT_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
          queue: 'report_queue',
          queueOptions: { durable: true },
          
        },
      },
    ]),
  ],
  controllers: [FileController],
  providers: [FileService, AzureStorageService],
})
export class FileModule {}