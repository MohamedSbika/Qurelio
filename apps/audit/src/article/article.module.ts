import { Module } from '@nestjs/common';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import { DatabaseModule } from 'database/database';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Chapter, ChapterSchema } from '../../../../libs/Schemas/chapter.schema';
import { Article, ArticleSchema } from '../../../../libs/Schemas/article.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
      DatabaseModule,
      MongooseModule.forFeature([{name:Chapter.name, schema: ChapterSchema}, {name:Article.name, schema: ArticleSchema}]),
      ClientsModule.register([
            {
              name: 'AUDIT_MICROSERVICE',
              transport: Transport.RMQ,
              options: {
                urls: ['amqp://localhost:5672'],  // RabbitMQ URL (change this to your server)
                queue: 'article_queue',             // Queue name
                queueOptions: {
                  durable: false,
                },
              },
            },
          ]),
    ],
  controllers: [ArticleController],
  providers: [ArticleService],
})
export class ArticleModule {}
