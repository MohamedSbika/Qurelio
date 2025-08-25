import { IsString, IsNotEmpty, IsArray, IsObject, IsOptional } from 'class-validator';

export class IngestFilesDto {
  @IsString()
  @IsNotEmpty()
  containerName: string;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  blobNames: string[];

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}