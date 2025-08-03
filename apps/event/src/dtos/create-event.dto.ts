import { IsString, IsNotEmpty, IsDateString, IsOptional, IsIn } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsDateString()
  start: string;

  @IsDateString()
  @IsOptional()
  end?: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Primary', 'Success', 'Warning', 'Danger'])
  category: string;

  @IsString()
  @IsOptional()
  @IsIn(['Audit', 'Action', 'Meeting', 'Reminder'])
  eventType?: string;
  
  @IsString()
  @IsOptional()
  description?: string;
}