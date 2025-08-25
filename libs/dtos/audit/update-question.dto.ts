import { PartialType } from '@nestjs/mapped-types';
import { CreateQuestionDto } from './create-question.dto';
import { IsOptional } from 'class-validator';
import { EvaluationStatus } from 'libs/Schemas/question.schema';

export class UpdateQuestionDto {
  @IsOptional()
  number?: number;

  @IsOptional()
  qst?: string;

  @IsOptional()
  evaluation?: EvaluationStatus;

  @IsOptional()
  observation?: string;

  // Remove articleId if not needed for updates
}
