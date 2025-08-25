import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateIsoStandardDto } from '../../../../libs/dtos/audit/create-iso_standard.dto';
import { UpdateIsoStandardDto } from '../../../../libs/dtos/audit/update-iso_standard.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { IsoStandard, IsoStandardDocument } from '../../../../libs/Schemas/iso_standard.schema';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';

@Injectable()
export class IsoStandardsService {
  constructor( @InjectModel(IsoStandard.name) private readonly isoModel: Model<IsoStandardDocument>,) {}

  

  async create(createIsoStandardDto: CreateIsoStandardDto): Promise<IsoStandard> {
    const newIso = new this.isoModel(createIsoStandardDto);
    return newIso.save();
  }

  async findAll(): Promise<IsoStandard[]> {
    return this.isoModel.find().exec();
  }

  async findOne(id: string): Promise<IsoStandard> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid ID format: ${id}`);
    }
    const iso = await this.isoModel.findById(id).exec();
    if (!iso) {
      throw new NotFoundException(`ISO Standard with id ${id} not found`);
    }
    return iso;
  }

  async update(id: string, updateIsoStandardDto: UpdateIsoStandardDto): Promise<IsoStandard> {
    const updated = await this.isoModel.findByIdAndUpdate(id, updateIsoStandardDto, {
      new: true,
      runValidators: true,
    }).exec();

    if (!updated) {
      throw new NotFoundException(`ISO Standard with id ${id} not found`);
    }

    return updated;
  }

  async remove(id: string): Promise<void> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid ID format: ${id}`);
    }
  
    const deleted = await this.isoModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`ISO Standard with id ${id} not found`);
    }
  }
}
