import { IsArray, IsString, IsNotEmpty } from 'class-validator';

export class CreateIsoStandardDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  version: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  requirements: string[];
}
