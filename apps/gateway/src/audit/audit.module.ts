import { forwardRef, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuditService } from './audit.service';
import { AuditController } from './audit.controller';
import { JwtService } from '@nestjs/jwt';
import { DatabaseModule } from 'database/database';
import { ArticleModule } from 'apps/audit/src/article/article.module';
import { ChapterModule } from 'apps/audit/src/chapter/chapter.module';
import { IsoStandardsModule } from 'apps/audit/src/iso_standards/iso_standards.module';
import { QuestionsModule } from 'apps/audit/src/questions/questions.module';

@Module({
  imports: [
    ClientsModule.register([
      {
      name: 'AUDIT_CLIENT',
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
        queue: 'audit_queue',
        queueOptions: {
          durable: false},
        },
      },
    ]),
    
    DatabaseModule, IsoStandardsModule, ChapterModule, ArticleModule,QuestionsModule
  ],
  
  providers: [AuditService],
  controllers: [AuditController],
  exports: [AuditService],

})
export class AuditModule {}
