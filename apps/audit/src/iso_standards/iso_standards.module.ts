import { Module } from '@nestjs/common';
import { IsoStandardsService } from './iso_standards.service';
import { IsoStandardsController } from './iso_standards.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IsoStandard, IsoStandardSchema } from '../../../../libs/Schemas/iso_standard.schema';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DatabaseModule } from 'database/database';
import { MongooseModule } from '@nestjs/mongoose';


@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([{ name: IsoStandard.name, schema: IsoStandardSchema }]),
    ClientsModule.register([
          {
            name: 'AUDIT_MICROSERVICE',
            transport: Transport.RMQ,
            options: {
              urls: ['amqp://localhost:5672'],  // RabbitMQ URL (change this to your server)
              queue: 'audit_queue',             // Queue name
              queueOptions: {
                durable: false,
              },
            },
          },
        ]),
  ],
  controllers: [IsoStandardsController],
  providers: [IsoStandardsService],
  exports: [IsoStandardsService],
})

export class IsoStandardsModule {}
