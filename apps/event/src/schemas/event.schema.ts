import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type EventDocument = Event & Document;

@Schema({
  timestamps: true,
})
export class Event {


  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true })
  start: Date;

  @Prop()
  end: Date;

  @Prop({ required: true })
  category: string; 

  @Prop({ enum: ['Audit', 'Action', 'Meeting', 'Reminder'], default: 'Meeting' })
  eventType: string;

  @Prop({ trim: true })
  description: string;

  // @Prop({ type: MongooseSchema.Types.ObjectId, required: true })
  // createdBy: string; // Will store the user's ID
}

export const EventSchema = SchemaFactory.createForClass(Event);