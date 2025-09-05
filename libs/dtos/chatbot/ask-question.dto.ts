import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class AskQuestionDto {
  @IsString()
  @IsNotEmpty()
  question: string;

  // We'll use a UUID for the session ID. 
  // This ensures the client sends a valid format.
  @IsUUID()
  @IsNotEmpty()
  sessionId: string;
}