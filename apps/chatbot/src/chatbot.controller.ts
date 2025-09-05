import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { ChatbotService } from './chatbot.service';

@Controller()
export class ChatbotController {
  private readonly logger = new Logger(ChatbotController.name);

  constructor(private readonly chatbotService: ChatbotService) {}

  @MessagePattern({ cmd: 'ask_chatbot' })
  async handleAskChatbot(
    @Payload() data: { question: string; sessionId: string; language?: string },
    @Ctx() context: RmqContext,
  ): Promise<{ answer: string }> {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    if (!data.sessionId) {
        this.logger.error('Received request without a sessionId. Aborting.');
        channel.ack(originalMsg);
        return { answer: "Error: A session ID is required to maintain conversation context." };
    }

    this.logger.log(`Received question for session [${data.sessionId}]: "${data.question}"`);

    let answer: string;
    try {
      answer = await this.chatbotService.getChatResponse(
        data.question,
        data.sessionId,
      );
      channel.ack(originalMsg);
    } catch (error) {
      this.logger.error(`Error processing chat request for session [${data.sessionId}]:`, error);
      channel.ack(originalMsg);
      answer = "Sorry, an error occurred while processing your request.";
    }
    return { answer };
  }
}