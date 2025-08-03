import { IsNotEmpty, IsNumber, IsString, IsMongoId } from 'class-validator';
import mongoose from 'mongoose';

export class CreateChapterDto {
  @IsNumber()
  @IsNotEmpty()
  num: number;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsMongoId()
  isoStandardId: string; // MongoDB ObjectId
}
