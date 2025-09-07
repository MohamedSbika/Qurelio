import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NotificationDocument = Notification & Document;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Notification {
  @Prop({ required: true })
  content: string;

  @Prop({ required: true })
  type: string;

  @Prop({ required: false })
  userId?: string;
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);
