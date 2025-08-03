import { Controller, Post, Body } from '@nestjs/common';
import { ChatbotService } from './chatbot.service';
import { franc } from 'franc';

@Controller('chatbot')
export class ChatbotController {
  constructor(private readonly chatbotService: ChatbotService) {}

  @Post('chat')
  async askChatbot(@Body('question') question: string): Promise<{ answer: string }> {
    // Detect language automatically
    const detectedLang = franc(question || '');
    console.log('API Gateway: Received chat request on /chat:', question, 'Detected language:', detectedLang);
    const response = await this.chatbotService.getChatResponse(question, detectedLang);
    return response;
  }
}
