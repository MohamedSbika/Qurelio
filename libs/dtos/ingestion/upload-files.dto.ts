import { IsString, IsNotEmpty, IsObject, IsOptional } from 'class-validator';

export class UploadFilesDto {
  @IsString()
  @IsNotEmpty()
  containerName: string;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}