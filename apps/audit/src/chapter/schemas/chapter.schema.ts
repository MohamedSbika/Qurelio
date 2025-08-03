// src/chapters/schemas/chapter.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ChapterDocument = Chapter & Document;

@Schema({ timestamps: true })
export class Chapter {
  @Prop({ required: true })
  num: number;

  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: 'IsoStandard', required: false })
  isoStandard: Types.ObjectId;
}

export const ChapterSchema = SchemaFactory.createForClass(Chapter);
