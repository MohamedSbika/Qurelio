// src/api-gateway/audit.controller.ts
import { Controller, Get, Post, Body, Param, Delete, Put, Patch, UseGuards, ValidationPipe, UsePipes, HttpStatus, BadRequestException } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import { CreateIsoStandardDto } from 'apps/audit/src/iso_standards/dto/create-iso_standard.dto';
import { AuditService } from './audit.service';
import { IsoStandard } from 'apps/audit/src/iso_standards/schemas/iso_standard.schema';
import { UpdateIsoStandardDto } from 'apps/audit/src/iso_standards/dto/update-iso_standard.dto';
import { CreateChapterDto } from 'apps/audit/src/chapter/dto/create-chapter.dto';
import { Chapter } from 'apps/audit/src/chapter/schemas/chapter.schema';
import { UpdateChapterDto } from 'apps/audit/src/chapter/dto/update-chapter.dto';
import { Article } from 'apps/audit/src/article/schemas/article.schema';
import { CreateArticleDto } from 'apps/audit/src/article/dto/create-article.dto';
import { UpdateArticleDto } from 'apps/audit/src/article/dto/update-article.dto';
import { isValidObjectId } from 'mongoose';
import { CreateQuestionDto } from 'apps/audit/src/questions/dto/create-question.dto';
import { Question } from 'apps/audit/src/questions/schemas/question.schema';
import { UpdateQuestionDto } from 'apps/audit/src/questions/dto/update-question.dto';
import { ObjectId } from 'typeorm';
import { CreateCommentDto } from 'apps/audit/src/comments/dto/create-comment.dto';
import { UpdateCommentDto } from 'apps/audit/src/comments/dto/update-comment.dto';

@Controller('iso-standards')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}



  
  // ===== ISO STANDARDS =====

  @Post()
  async create(@Body() createIsoDto: CreateIsoStandardDto){
    return this.auditService.createIso(createIsoDto);
  }

  @Get()
  async findAll(): Promise<IsoStandard[]> {
    return this.auditService.findAllStandards();
  }

  @Get(':id')
  async findOne( @Param('id') id: string){
    return this.auditService.findOneStandard(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateIsoStandardDto: UpdateIsoStandardDto,
  ): Promise<IsoStandard> {
    return this.auditService.update(id, updateIsoStandardDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    console.log('Gateway Controller received id:', id);
    return this.auditService.remove(id);
  }
  @Post('chapters')
  @UsePipes(new ValidationPipe({ transform: true }))
  createChapter(@Body() createChapterDto: CreateChapterDto) {
    return this.auditService.createChapter(createChapterDto);
  }
  @Get('findAllChapters')
  findAllChapters(): Promise<Chapter[]> {
    console.log('Gateway: Calling findAllChapters');

    return this.auditService.findAllChapters();
  }

  @Get('chapters/:id')
  findOneChapter(@Param('id') id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid chapter ID format: '${id}'`);
    }
    return this.auditService.findOneChapter(id);
  }  
  @Get('chapters/isoStandard/:isoStandardId')
  findByIsoStandard(@Param('isoStandardId') isoStandardId: string) {
    if (!isValidObjectId(isoStandardId)) {
      throw new BadRequestException(`Invalid standard ID format: '${isoStandardId}'`);
    }
    return this.auditService.findChaptersByIsoStandard(isoStandardId);
  }


  @Put('chapters/:id')
  updateChapter(@Param('id') id: string, @Body() updateChapterDto: UpdateChapterDto) {
    return this.auditService.updateChapter(id, updateChapterDto);
  }

  @Delete('chapters/:id')
  removeChapter(@Param('id') id: string) {
    console.log('Gateway: Calling removeChapter with ID:', id);
    return this.auditService.removeChapter(id);
  }


  // ===== ARTICLES =====
  @Post('createArticle')
  async createArticle(@Body() createArticleDto: CreateArticleDto) {
    return this.auditService.createArticle(createArticleDto);
  }

  @Get('findAllArticles')
  async findAllArticles(): Promise<Article[]> {
    return this.auditService.findAllArticles();
  }

  @Get('findoneArticle/:id')
  findOneArticle(@Param('id') id: string): Promise<Article> {
    return this.auditService.findOneArticle(id);
  }
   @Get('/findArticleByChapter/:chapterId')
  findArticleByChapter(@Param('chapterId') chapterId: string) {
    return this.auditService.findArticlesByChapter(chapterId);
  }

  @Put('articles/updateArticle/:id')
  updateArticle(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
    return this.auditService.updateArticle(id, updateArticleDto);
  }

  @Delete('removeArticle/:id')
  removeArticle(@Param('id') id: string) {
    return this.auditService.removeArticle(id);
  }


  /////Questions

  @Post('createQuestion')
  @UsePipes(new ValidationPipe())
  async createQuestion(@Body() createQuestionDto: CreateQuestionDto){
    console.log('Received createQuestion request:', createQuestionDto);
    return this.auditService.createQuestion(createQuestionDto);
  }

  @Get('findAllQuestions')
  async findAllQuestions(): Promise<Question[]> {
    return this.auditService.findAllQuestions();
  }

  @Get('findoneQuestion/:id')
  findOneQuestion(@Param('id') id: string): Promise<Question> {
    return this.auditService.findOneQuestion(id);
  }
  //  @Get('/findArticleByCh/:chapterId')
  // findArticleByChapter(@Param('chapterId') chapterId: string) {
  //   return this.auditService.findArticlesByChapter(chapterId);
  // }

  @Put('updateQuestion/:id')
  updateQuestion(@Param('id') id: string, @Body() updateQuestionDto: UpdateQuestionDto) {
    return this.auditService.updateQuestion(id, updateQuestionDto);
  }

  @Delete('removeQuestion/:id')
  removeQuestion(@Param('id') id: string) {
    return this.auditService.removeQuestion(id);
  }

  @Get('/findQuestionsByArticle/:articleId')
  findQuestionsByArticle(@Param('articleId') articleId: string) {
    return this.auditService.findQuestionsByArticle(articleId);
  }


  @Post('createComment')
  async createComment(@Body() createCommentDto: CreateCommentDto) {
    return this.auditService.createComment(createCommentDto);
  }

  @Get('findAllComments')
  async findAllComments(): Promise<any[]> {
    return this.auditService.findAllComments();
  }

  @Get('findOneComment/:id')
  findOneComment(@Param('id') id: string): Promise<any> {
    return this.auditService.findOneComment(id);
  }

  @Put('updateComment/:id')
  updateComment(@Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto) {
    return this.auditService.updateComment(id, updateCommentDto);
  }

  @Delete('removeComment/:id')
  removeComment(@Param('id') id: string): Promise<void> {
    return this.auditService.removeComment(id);
  }


}
