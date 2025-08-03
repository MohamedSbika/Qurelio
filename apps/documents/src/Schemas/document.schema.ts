import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IsoStandard } from 'apps/audit/src/iso_standards/schemas/iso_standard.schema';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ _id: false })
class UpdateRecord {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Users', required: true })
  userId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  userName: string;

  @Prop({ required: true })
  updatedAt: Date;
}
const UpdateRecordSchema = SchemaFactory.createForClass(UpdateRecord);

@Schema({ timestamps: true })
export class File {
  @Prop({ required: true })
  originalName: string;

  @Prop({ required: true, unique: true })
  blobName: string;

  @Prop({ required: true })
  url: string;

  @Prop({ required: true })
  mimetype: string;
  
  @Prop({ required: true })
  size: number;

  @Prop({ required: true })
  containerName: string;

  @Prop({ type: UpdateRecordSchema })
  lastUpdatedBy?: UpdateRecord;

  @Prop({ type: [UpdateRecordSchema], default: [] })
  updateHistory: UpdateRecord[];
}

export type FileDocument = File & Document;
export const FileSchema = SchemaFactory.createForClass(File);