import { Module } from '@nestjs/common';
import { AuditController } from './audit.controller';
import { AuditService } from './audit.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IsoStandard } from '../../../libs/Schemas/iso_standard.schema';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { IsoStandardsController } from './iso_standards/iso_standards.controller';
import { IsoStandardsService } from './iso_standards/iso_standards.service';
import { IsoStandardsModule } from './iso_standards/iso_standards.module';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Chapter } from '../../../libs/Schemas/chapter.schema';
import { ChapterModule } from './chapter/chapter.module';
import { ArticleModule } from './article/article.module';
import { DatabaseModule } from 'database/database';
import { QuestionsModule } from './questions/questions.module';
import { CommentsModule } from './comments/comments.module';
@Module({
  imports: [
    IsoStandardsModule,
    ChapterModule,
    ArticleModule,
    DatabaseModule,
    QuestionsModule,
    CommentsModule,
    ClientsModule.register([
      {
        name: 'AUDIT_MICROSERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],  // RabbitMQ URL (change this to your server)
          queue: 'audit_queue',             // Queue name
          queueOptions: {
            durable: false,
          },
        },
      },
    ]),
  ],

  
  controllers: [AuditController],
  providers: [AuditService],
  exports: [AuditService]
})
export class AuditModule {}
