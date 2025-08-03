// apps/api-gateway/src/gateway.service.ts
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
    language?: string,
  ): Promise<{ answer: string }> {
    // Send the question and language to the chatbot microservice
    return firstValueFrom(
      this.chatbotClient.send({ cmd: 'ask_chatbot' }, { question, language }),
    );
  }
}