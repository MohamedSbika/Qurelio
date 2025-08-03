import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NotifDocument = HydratedDocument<Notif>;

@Schema({ timestamps: true }) // `timestamps` adds createdAt and updatedAt
export class Notif {
  @Prop({ required: true })
  userId: string; // The ID of the user who should see the notification

  @Prop({ required: true })
  message: string;

  @Prop({ default: false })
  isRead: boolean;
}

export const NotifSchema = SchemaFactory.createForClass(Notif);