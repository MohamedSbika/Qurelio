// apps/chatbot-microservice/src/app.controller.ts
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { ChatbotService } from './chatbot.service'; // Importation du ChatbotService

@Controller()
export class ChatbotController {
  constructor(private readonly chatbotService: ChatbotService) {} // Injection du ChatbotService

  @MessagePattern({ cmd: 'ask_chatbot' })
  async handleAskChatbot(
    @Payload() data: { question: string, language?: string },
    @Ctx() context: RmqContext
  ): Promise<{ answer: string }> {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    console.log('Chatbot Microservice: Received question via RMQ:', data.question, 'Language:', data.language);

    let answer: string;
    try {
      // Pass the language to the service
      answer = await this.chatbotService.getChatResponse(data.question, data.language);
      channel.ack(originalMsg); // Accusé de réception après traitement réussi
    } catch (error) {
      console.error('Chatbot Microservice: Error processing chat request:', error);
      channel.ack(originalMsg); // Accusé de réception même en cas d'erreur pour éviter les re-livraisons infinies
      answer = "Désolé, une erreur est survenue lors du traitement de votre demande.";
    }
    return { answer };
  }
}