
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ChapterService } from './chapter.service';
import { UpdateChapterDto } from './dto/update-chapter.dto';
import { CreateChapterDto } from './dto/create-chapter.dto';
import { Chapter } from './schemas/chapter.schema';

@Controller()
export class ChaptersController {
  constructor(private readonly chapterService: ChapterService) {}

  @MessagePattern({ cmd: 'createChapter' })
  create(@Payload() data: CreateChapterDto) {
    return this.chapterService.create(data);
  }

  @MessagePattern({ cmd: 'findAllChapters' })
  findAll() {
    console.log('Microservice: findAllChapters triggered');

    return this.chapterService.findAll();
  }

  @MessagePattern({ cmd: 'findOneChapter' })
  findOne(@Payload() data: { id: string }) {
    return this.chapterService.findById(data.id);
  }

  @MessagePattern({ cmd: 'updateChapter' })
  update(@Payload() data: { id: string; updateChapterDto: UpdateChapterDto }) {
    return this.chapterService.update(data.id, data.updateChapterDto);
  }

  @MessagePattern({ cmd: 'removeChapter' })
  remove(@Payload() id: string ) {
    console.log('Microservice: removeChapter triggered with ID:', id);
    return this.chapterService.remove(id);
  }

  @MessagePattern({ cmd: 'getChaptersByStandard' })
  getChaptersByStandard(@Payload() data: { standardId: string }) {
    return this.chapterService.findByIsoStandard(data.standardId);
  }
}
