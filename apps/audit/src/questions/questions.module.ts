import { Module } from '@nestjs/common';
import { QuestionsService } from './questions.service';
import { QuestionsController } from './questions.controller';
import { DatabaseModule } from 'database/database/database.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Question, QuestionSchema } from '../../../../libs/Schemas/question.schema';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Article, ArticleSchema } from '../../../../libs/Schemas/article.schema';
import { Chapter, ChapterSchema } from '../../../../libs/Schemas/chapter.schema';
import { IsoStandard, IsoStandardSchema } from '../../../../libs/Schemas/iso_standard.schema';
import { ConfigResourceTypes } from '@nestjs/microservices/external/kafka.interface';
import { ConfigService } from '@nestjs/config';
import { AzureStorageService } from 'libs/shared/azure-blob.service';

@Module({

  imports: [
        DatabaseModule,
        MongooseModule.forFeature([{name:Question.name, schema: QuestionSchema}, {name:Article.name, schema: ArticleSchema},
          {name:Chapter.name, schema: ChapterSchema}, {name:IsoStandard.name, schema: IsoStandardSchema}]),
        ClientsModule.register([
              {
                name: 'AUDIT_MICROSERVICE',
                transport: Transport.RMQ,
                options: {
                  urls: ['amqp://localhost:5672'],  
                  queue: 'audit_queue',             
                  queueOptions: {
                    durable: false,
                  },
                },
              },
            ]),
          
      ],
  controllers: [QuestionsController],
  providers: [QuestionsService, AzureStorageService],
})
export class QuestionsModule {}
