// src/chapters/chapters.controller.ts
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ArticleService } from './article.service';
import { CreateArticleDto } from '../../../../libs/dtos/audit/create-article.dto';
import { UpdateArticleDto } from '../../../../libs/dtos/audit/update-article.dto';

@Controller()
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @MessagePattern({cmd: 'createArticle' })                                                    
  create(@Payload() data: CreateArticleDto) {
    console.log('Received createArticle command with data:', data);
    return this.articleService.create(data);
  }

  @MessagePattern({cmd:'findAllArticles'})
  findAll() {
    return this.articleService.findAll();
  }

  @MessagePattern({cmd:'findOneArticle'})
  findOne(@Payload() data: {id: string}) {
    return this.articleService.findById(data.id);
  }

  @MessagePattern({cmd:'updateArticle'})
  update(@Payload() data: { id: string; updateArticleDto: UpdateArticleDto }) {
    return this.articleService.update(data.id, data.updateArticleDto);
  }
  

  @MessagePattern({cmd:'removeArticle'})
  remove(@Payload() id: string) {
    return this.articleService.remove(id);
  
  }
  @MessagePattern({ cmd: 'getArticlesByChapter' })
  getArticlesByChapter(@Payload() data: {chapterId: string}) {
    return this.articleService.findByChapter(data.chapterId);
  }
}