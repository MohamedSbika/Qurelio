import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ChatbotService {
  constructor(
    @Inject('CHATBOT_CLIENT') private readonly chatbotClient: ClientProxy,
  ) {}

  async getChatResponse(
    question: string,
    sessionId: string,
    language?: string,
  ): Promise<{ answer: string }> {
    
    const payload = {
      question,
      sessionId,
      language,
    };

    return firstValueFrom(
      this.chatbotClient.send({ cmd: 'ask_chatbot' }, payload),
    );
  }
}