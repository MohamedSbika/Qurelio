
import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, Types } from 'mongoose';
import { Chapter, ChapterDocument } from '../../../../libs/Schemas/chapter.schema';
import { CreateChapterDto } from '../../../../libs/dtos/audit/create-chapter.dto';
import { UpdateChapterDto } from '../../../../libs/dtos/audit/update-chapter.dto';
import { IsoStandard, IsoStandardDocument } from '../../../../libs/Schemas/iso_standard.schema';

@Injectable()
export class ChapterService {
  constructor(
    @InjectModel(Chapter.name)
    private readonly chapterModel: Model<ChapterDocument>,

    @InjectModel(IsoStandard.name)
    private readonly isoStandardModel: Model<IsoStandardDocument>,
  ) {}

  async create(createDto: CreateChapterDto): Promise<Chapter> {
    const isoStandardId = String(createDto.isoStandardId);
  
    if (!Types.ObjectId.isValid(isoStandardId)) {
      throw new BadRequestException('Invalid ISO Standard ID format');
    }
  
    const isoStandard = await this.isoStandardModel.findById(isoStandardId);
    if (!isoStandard) {
      throw new NotFoundException(`IsoStandard with ID ${isoStandardId} not found`);
    }
    const existingChapter = await this.chapterModel.findOne({ isoStandard: isoStandard._id, num: createDto.num });
    if (existingChapter) {
      throw new BadRequestException(`chapter with number ${createDto.num} already exists in this standard`);
    }
  
    const newChapter = new this.chapterModel({
      num: createDto.num,
      name: createDto.name,
      isoStandard: isoStandard._id,
    });
  
    return newChapter.save();
  }
  

  async findAll(): Promise<Chapter[]> {
    console.log('Service: Fetching all chapters...');
    try {
      const chapters = await this.chapterModel.find()
        .populate('isoStandard')
        .lean()
        .exec();
      console.log('Service: Found chapters:', chapters);
      return chapters;
    } catch (error) {
      console.error('Service: Error fetching chapters:', error);
      throw error;
    }
  }

  async findById(id: string): Promise<Chapter> {
    console.log('Finding chapter by ID:', id);
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid Chapter ID format');
    }

    const chapter = await this.chapterModel.findById(id).exec();
    if (!chapter) {
      throw new NotFoundException(`Chapter with ID ${id} not found`);
    }

    return chapter;
  }

  async update(id: string, updateDto: UpdateChapterDto): Promise<Chapter> {
    const chapter = await this.findById(id);

    if (updateDto.isoStandardId) {
      if (!Types.ObjectId.isValid(updateDto.isoStandardId)) {
        throw new BadRequestException('Invalid ISO Standard ID format');
      }

      const isoStandard = await this.isoStandardModel.findById(updateDto.isoStandardId);
      if (!isoStandard) {
        throw new NotFoundException(`IsoStandard with ID ${updateDto.isoStandardId} not found`);
      }

      chapter.isoStandard = isoStandard._id as Types.ObjectId;
    }

    if (updateDto.name !== undefined) {
      chapter.name = updateDto.name;
    }

    if (updateDto.num !== undefined) {
      chapter.num = updateDto.num;
    }

    const updatedChapter = await this.chapterModel.findByIdAndUpdate((chapter as ChapterDocument)._id, chapter, { new: true });
    if (!updatedChapter) {
      throw new NotFoundException(`Chapter with ID ${(chapter as ChapterDocument)._id} not found after update`);
    }
    return updatedChapter;
  }

  async remove (id:string) {
    const filter = { _id: id };
    return this.chapterModel.deleteOne(filter);
  }

 
  async findByIsoStandard(isoStandardId: string): Promise<Chapter[]> {
    if (!isValidObjectId(isoStandardId)) {
      throw new BadRequestException('Invalid ISO Standard ID format');
    }
  
    return this.chapterModel.find({
      isoStandard: new Types.ObjectId(isoStandardId),
    }).exec();
  }
  
}
