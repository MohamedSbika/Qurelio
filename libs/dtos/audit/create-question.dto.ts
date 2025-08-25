import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { EvaluationStatus } from "libs/Schemas/question.schema";
import { Types } from "mongoose";

export class CreateQuestionDto {

    @IsNotEmpty()
    number: number;

    @IsNotEmpty()
    @IsString()
    qst: string;

    @IsNotEmpty()
    @IsEnum(EvaluationStatus)
    evaluation: EvaluationStatus;

    @IsOptional()
    @IsString()
    observation?: string;

    @IsOptional()
    note?: number;

    @IsNotEmpty()
    articleId: Types.ObjectId;
}
