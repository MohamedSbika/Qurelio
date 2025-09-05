import { Controller, Post, Body, ValidationPipe } from '@nestjs/common';
import { ChatbotService } from './chatbot.service';
import { franc } from 'franc';
import { AskQuestionDto } from 'libs/dtos/chatbot/ask-question.dto';

@Controller('chatbot')
export class ChatbotController {
  constructor(private readonly chatbotService: ChatbotService) {}

  @Post('chat')
  async askChatbot(@Body(new ValidationPipe()) askQuestionDto: AskQuestionDto): Promise<{ answer: string }> {
    const { question, sessionId } = askQuestionDto;
    const detectedLang = franc(question || '');
    
    console.log(`API Gateway: Received request for session [${sessionId}]: "${question}"`);

    const response = await this.chatbotService.getChatResponse(question, sessionId, detectedLang);
    return response;
  }
}