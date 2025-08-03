import { IsNotEmpty, IsNumber, IsString, IsMongoId } from 'class-validator';

export class CreateArticleDto {
  @IsNumber()
  @IsNotEmpty()
  num: number;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsMongoId()
  @IsNotEmpty()
  chapterId: string; // MongoDB ObjectId as string
}
