import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';
import { Comment, CommentSchema } from '../../../../libs/Schemas/comment.schema';
import { DatabaseModule } from 'database/database';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
      DatabaseModule,
        MongooseModule.forFeature([{name:Comment.name, schema: CommentSchema}]),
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
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}
