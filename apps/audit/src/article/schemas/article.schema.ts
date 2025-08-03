// src/articles/schemas/article.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ArticleDocument = Article & Document;

@Schema({ timestamps: true })
export class Article {
  @Prop({ required: true })
  num: number;

  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: 'Chapter', required: false })
  chapter: Types.ObjectId;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
