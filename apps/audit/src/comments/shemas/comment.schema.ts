import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type CommentDocument = Comment & Document;

@Schema({
  timestamps: true,
})
export class Comment {
  @Prop({ required: true, trim: true })
  text: string;

  @Prop({ required: true, trim: true })
  author: string;

  @Prop({ required: true, trim: true })
  relatedTo: string;

}

export const CommentSchema = SchemaFactory.createForClass(Comment);
