import { Controller } from '@nestjs/common';
import { Ctx, MessagePattern, Payload, RmqContext } from '@nestjs/microservices';
import { QuestionsService } from './questions.service';
import { CreateQuestionDto } from '../../../../libs/dtos/audit/create-question.dto';
import { UpdateQuestionDto } from '../../../../libs/dtos/audit/update-question.dto';

@Controller()
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @MessagePattern({cmd:'createQuestion'})
  async create(@Payload() createQuestionDto: CreateQuestionDto, @Ctx() context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();
    try {
    console.log('Received createQuestion command with data:', createQuestionDto);
    const result= await this.questionsService.create(createQuestionDto);
    channel.ack(originalMessage);
    return result;
    } catch (error) {
      console.error('Error processing createQuestion command:', error);
      channel.nack(originalMessage, false, false); // Acknowledge the message even if there's an error
      throw error; // Rethrow the error to be handled by the caller
    }
  }

  @MessagePattern({cmd:'findAllQuestions'})
  findAll() {
    return this.questionsService.findAll();
  }

  @MessagePattern({cmd:'findOneQuestion'})
  findOne(@Payload() data: {id: string}) {
    console.log('Received findOneQuestion command with ID:', data.id);
    return this.questionsService.findById({ id: data.id });
  }

  @MessagePattern({ cmd: 'getQuestionsByArticle' })
  findQuestionsByArticle(@Payload() data: {articleId: string}) {
    return this.questionsService.findByArticle(data.articleId);
  }

  @MessagePattern({cmd:'updateQuestion'})
  update(@Payload() payload: { id: string, updateQuestionDto: UpdateQuestionDto }) {
    const { id, updateQuestionDto } = payload;
    return this.questionsService.update(id, updateQuestionDto);
  }

  @MessagePattern({cmd:'removeQuestion'})
  remove(@Payload() id: string) {
    return this.questionsService.remove(id);
  }

  // @MessagePattern({cmd:'generateChecklistFile'})
  // async generateChecklistFile(@Payload() standardId: string) {
  //   console.log('Received generateChecklistFile command with standardId:', standardId);
  //   return this.questionsService.generateChecklistFile(standardId);
  // }
}
