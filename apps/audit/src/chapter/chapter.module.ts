import { Module } from '@nestjs/common';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ClientsModule, Transport } from '@nestjs/microservices';
import { DatabaseModule } from 'database/database';
import { Chapter, ChapterSchema } from '../../../../libs/Schemas/chapter.schema';
import { ChaptersController } from './chapter.controller';
import { ChapterService } from './chapter.service';
import { IsoStandard, IsoStandardSchema } from '../../../../libs/Schemas/iso_standard.schema';
import { MongooseModule } from '@nestjs/mongoose';


@Module({
  imports: [
    DatabaseModule,
      MongooseModule.forFeature([{name:Chapter.name, schema: ChapterSchema}, {name:IsoStandard.name, schema: IsoStandardSchema}]),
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
  controllers: [ChaptersController],
  providers: [ChapterService],
  exports: [ChapterService],
})

export class ChapterModule {}
