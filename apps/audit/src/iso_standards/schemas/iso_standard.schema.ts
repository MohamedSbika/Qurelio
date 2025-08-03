// src/iso_standards/schemas/iso_standard.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type IsoStandardDocument = IsoStandard & Document;

@Schema({ timestamps: true })
export class IsoStandard {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  version: string;

  @Prop({ required: true })
  category: string;

  @Prop({ type: [String] })
  requirements: string[];
}

export const IsoStandardSchema = SchemaFactory.createForClass(IsoStandard);
