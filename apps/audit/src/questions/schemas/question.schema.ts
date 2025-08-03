
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type QuestionDocument = Question & Document;

export enum EvaluationStatus {
  NON_COMPLIANT = 'Non Compliant',
  PARTIALLY_COMPLIANT = 'Partially Compliant',
  MOSTLY_COMPLIANT = 'Mostly Compliant',
  FULLY_COMPLIANT = 'Fully Compliant',
  NON_APPLICABLE = 'Not Applicable',


}

@Schema()
export class Question {

  @Prop({ required: true })
  number: number;
  
  @Prop({ required: true })
  qst: string;

  @Prop({ enum: EvaluationStatus, required: true })
  evaluation: EvaluationStatus;

  @Prop()
  observation: string;

  @Prop({ min: 0, max: 100, required: true })
  note: number; 

   @Prop({ type: Types.ObjectId, ref: 'Article', required: true })
    article: Types.ObjectId;
  
}

export const QuestionSchema = SchemaFactory.createForClass(Question);

QuestionSchema.pre<QuestionDocument>('save', function (next) {
  const evaluationScoreMap: Record<EvaluationStatus, number> = {
    [EvaluationStatus.NON_COMPLIANT]: 0,
    [EvaluationStatus.PARTIALLY_COMPLIANT]: 45,
    [EvaluationStatus.MOSTLY_COMPLIANT]: 75,
    [EvaluationStatus.FULLY_COMPLIANT]: 100,
    [EvaluationStatus.NON_APPLICABLE]: 0, // Or whatever you decide
  };

  if (this.evaluation && (this.note === undefined || this.note === null)) {
    this.note = evaluationScoreMap[this.evaluation];
  }

  next();
});