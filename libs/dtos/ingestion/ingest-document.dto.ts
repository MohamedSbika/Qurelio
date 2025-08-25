import { IsString, IsNotEmpty, IsObject, IsOptional } from 'class-validator';

export class IngestDocumentDto {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}