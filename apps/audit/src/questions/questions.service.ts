import { BadRequestException, Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { CreateQuestionDto } from 'libs/dtos/audit/create-question.dto';
import { UpdateQuestionDto } from 'libs/dtos/audit/update-question.dto';
import { InjectModel } from '@nestjs/mongoose';
import { EvaluationStatus, Question } from '../../../../libs/Schemas/question.schema';
import { isValidObjectId, Model, Types } from 'mongoose';
import { Article } from '../../../../libs/Schemas/article.schema';
import { ConfigService } from '@nestjs/config';
import { Chapter } from '../../../../libs/Schemas/chapter.schema';
import { IsoStandard } from '../../../../libs/Schemas/iso_standard.schema';
import { AzureStorageService } from 'libs/shared/azure-blob.service';

@Injectable()
export class QuestionsService {
  constructor(
    @ InjectModel('Question')
    private readonly questionModel: Model<Question>, 
    @ InjectModel('Chapter')
    private readonly chapterModel: Model<Chapter>,
    @ InjectModel('IsoStandard')
    private readonly isoStandardModel: Model<IsoStandard>,

    @ InjectModel('Article')
    private readonly articleModel: Model<Article>,
    private readonly azureBlobService: AzureStorageService,
    private readonly configService: ConfigService, 
  ) {}

    async create(createQuestionDto: CreateQuestionDto): Promise<Question> {

      const note = this.calculateNote(createQuestionDto.evaluation);

      const createdQuestion = new this.questionModel({
        number: createQuestionDto.number,
        qst: createQuestionDto.qst,
        evaluation: createQuestionDto.evaluation,
        observation: createQuestionDto.observation,
        article: createQuestionDto.articleId,
        note: note,
       
      });
  
      return createdQuestion.save();
    }
  private calculateNote(evaluation: EvaluationStatus): number {
    switch (evaluation) {
      case EvaluationStatus.NON_COMPLIANT:
        return 0;
      case EvaluationStatus.PARTIALLY_COMPLIANT:
        return 45;
      case EvaluationStatus.MOSTLY_COMPLIANT:
        return 75;
      case EvaluationStatus.FULLY_COMPLIANT:
        return 100;
      case EvaluationStatus.NON_APPLICABLE:
        return 0;
      default:
        return 0;
    }  
  }

  async findAll(): Promise<Question[]> {
    try {
      console.log('Fetching all questions...');
      const questions = await this.questionModel.find().lean().exec();
      console.log(`Found ${questions.length} questions`);
      return questions;
    } catch (error) {
      console.error('Error fetching questions:', error);
      throw new InternalServerErrorException('Failed to fetch questions');
    }
  }
  

  async findById(payload: {id: string}): Promise<Question> {
      console.log('Finding Question by ID:', payload.id);
      if (!isValidObjectId(payload.id)) {
        throw new BadRequestException('Invalid Question ID format');
      }
  
      const question = await this.questionModel.findById(payload.id).exec();
      if (!question) {
        throw new NotFoundException(`Question with ID ${payload.id} not found`);
      }
  
      return question;
    }

    async findByArticle(articleId: string): Promise<Question[]> {
      if (!Types.ObjectId.isValid(articleId)) {
        throw new BadRequestException('Invalid article ID');
      }
  
      return this.questionModel
        .find({article: articleId })
        .populate('article')
        .sort({ num: 1 })
        .exec();
    }


    // async update(id: string, updateQuestionDto: UpdateQuestionDto): Promise<Question> {
    //   if (!isValidObjectId(id)) {
    //     throw new BadRequestException('Invalid Question ID format');
    //   }
  
    //   const existingQuestion = await this.findById({ id });
  
    //   const updateData = { ...updateQuestionDto };
    //   if (updateData.evaluation) {
    //     updateData.note = this.calculateNote(updateData.evaluation);
    //   }
  
    //   const updatedQuestion = await this.questionModel
    //     .findByIdAndUpdate(id, updateData, { new: true })
    //     .exec();
  
    //   if (!updatedQuestion) {
    //     throw new NotFoundException(`Question with ID ${id} not found`);
    //   }

    //   const article = await this.articleModel.findById(updateQuestionDto.articleId).exec();
    //   if (!article) {
    //     throw new NotFoundException(`Article with ID ${updateQuestionDto.articleId} not found`);
    //   }
    //   const chapter = await this.chapterModel.findById(article.chapter).exec();
    //   if (!chapter) {
    //     throw new NotFoundException(`Chapter with ID ${article.chapter} not found`);
    //   }
    //   // const fileUrl = await this.generateChecklistFile(chapter.isoStandard.toString());
  
    //   return updatedQuestion;
    // }
    async update(id: string, updateQuestionDto: UpdateQuestionDto): Promise<Question> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid Question ID format');
    }

    // Verify the question exists first
    const existingQuestion = await this.questionModel.findById(id).exec();
    if (!existingQuestion) {
      throw new NotFoundException(`Question with ID ${id} not found`);
    }

    // Prepare update data
    const updateData: any = { ...updateQuestionDto };
    
    // Recalculate note if evaluation is being updated
    if (updateData.evaluation) {
      updateData.note = this.calculateNote(updateData.evaluation);
    }

    // Perform the update
    try {
      const updatedQuestion = await this.questionModel
        .findByIdAndUpdate(id, updateData, { new: true })
        .exec();

      if (!updatedQuestion) {
        throw new NotFoundException(`Question with ID ${id} not found`);
      }

      return updatedQuestion;
    } catch (error) {
      console.error('Error updating question:', error);
      throw new InternalServerErrorException('Failed to update question');
    }
  }

  

    async remove (id:string) {
      const filter = { _id: id };
      return this.questionModel.deleteOne(filter);
    }
  
}
