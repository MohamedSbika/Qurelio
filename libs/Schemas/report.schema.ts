import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export enum ReportType {
  COMPLIANCE_CHECKLIST = 'ComplianceChecklist',
  NON_CONFORMITY = 'NonConformity',
  OTHERS='Others'
}

@Schema({ timestamps: true })
export class Report extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, enum: ReportType })
  type: ReportType;

  @Prop({ required: true })
  standardName: string;

  @Prop({ required: true })
  downloadUrl: string; // URL to the PDF in Azure

  @Prop({ required: true }) // <-- ADD THIS LINE
  blobName: string;
}

export const ReportSchema = SchemaFactory.createForClass(Report);