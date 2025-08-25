import { Module } from '@nestjs/common';
import { EventController } from './event.controller';
import { EventService } from './event.service';
import { DatabaseModule } from 'database/database';
import { MongooseModule } from '@nestjs/mongoose';
import { Event, EventSchema } from '../../../libs/Schemas/event.schema';

@Module({
  imports: [
    DatabaseModule,
          MongooseModule.forFeature([{name:Event.name, schema: EventSchema}]),
  ],
  controllers: [EventController],
  providers: [EventService],
})
export class EventModule {}
