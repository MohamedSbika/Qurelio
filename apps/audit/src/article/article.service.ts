

import {
  BadRequestException,
  Injectable,
  NotFoundException,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Article, ArticleDocument } from '../../../../libs/Schemas/article.schema';
import { Chapter, ChapterDocument } from '../../../../libs/Schemas/chapter.schema';
import { CreateArticleDto } from '../../../../libs/dtos/audit/create-article.dto';
import { UpdateArticleDto } from '../../../../libs/dtos/audit/update-article.dto';

@Injectable()
export class ArticleService {
  constructor(
    @InjectModel(Article.name)
    private readonly articleModel: Model<ArticleDocument>,
    @InjectModel(Chapter.name)
    private readonly chapterModel: Model<ChapterDocument>,
  ) {}

  async create(createDto: CreateArticleDto): Promise<Article> {
    const chapter = await this.chapterModel.findById(createDto.chapterId);
    if (!chapter) {
      throw new NotFoundException(`Chapter with ID ${createDto.chapterId} not found`);
    }
    const existingArticle = await this.articleModel.findOne({ chapter: chapter._id, num: createDto.num });
  if (existingArticle) {
    throw new BadRequestException(`Article with number ${createDto.num} already exists in this chapter`);
  }

    const article = new this.articleModel({
      num: createDto.num,
      name: createDto.name,
      chapter: chapter._id,
    });

    return article.save();
  }

  async findAll(): Promise<Article[]> {
    try {
      return await this.articleModel.find().exec();
    } catch (error) {
      throw new HttpException('Failed to fetch articles', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findById(id: string): Promise<Article> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid article ID');
    }

    const article = await this.articleModel.findById(id).populate('chapter');

    if (!article) {
      throw new NotFoundException(`Article with ID ${id} not found`);
    }

    return article;
  }

  async update(id: string, updateDto: UpdateArticleDto): Promise<Article> {
    const article = await this.findById(id);

    if (updateDto.chapterId) {
      const chapter = await this.chapterModel.findById(updateDto.chapterId);
      if (!chapter) {
        throw new NotFoundException(`Chapter with ID ${updateDto.chapterId} not found`);
      }
      article.chapter = chapter._id as Types.ObjectId;
    }

    if (updateDto.name) {
      article.name = updateDto.name;
    }

    if (updateDto.num !== undefined) {
      article.num = updateDto.num;
    }

    return (article as ArticleDocument).save();
  }

  async remove (id:string) {
    const filter = { _id: id };
    return this.articleModel.deleteOne(filter);
  }

  async findByChapter(chapterId: string): Promise<Article[]> {
    if (!Types.ObjectId.isValid(chapterId)) {
      throw new BadRequestException('Invalid chapter ID');
    }

    return this.articleModel
      .find({ chapter: new Types.ObjectId(chapterId) })
      .populate('chapter')
      .sort({ num: 1 });
  }
}

