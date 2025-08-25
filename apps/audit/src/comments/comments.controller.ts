import { Controller, Get } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from '../../../../libs/dtos/audit/create-comment.dto';
import { UpdateCommentDto } from '../../../../libs/dtos/audit/update-comment.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @MessagePattern({ cmd: 'createComment' })
  create(@Payload() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }
  @MessagePattern({ cmd: 'findAllComments' })
  @Get()
  async findAll() {
    return this.commentsService.findAll();
  }
  @MessagePattern({ cmd: 'findOneComment' })
  findOne(@Payload() id: string) {
    return this.commentsService.findOne(id);
  }
  @MessagePattern({ cmd: 'updateComment' })
  update(@Payload() { id, updateCommentDto }: { id: string; updateCommentDto: UpdateCommentDto }) {
    return this.commentsService.update(id, updateCommentDto);
  }
  @MessagePattern({ cmd: 'removeComment' })
  remove(@Payload() id: string) {
    return this.commentsService.remove(id);
  }

}
