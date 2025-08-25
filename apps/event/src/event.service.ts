import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event, EventDocument } from '../../../libs/Schemas/event.schema';
import { CreateEventDto } from '../../../libs/dtos/event/create-event.dto';

@Injectable()
export class EventService {
  constructor(@InjectModel(Event.name) private eventModel: Model<Event>) {}

  async create(createEventDto: CreateEventDto): Promise<Event> {
    const newEvent = new this.eventModel({
      ...createEventDto,
    });
    return newEvent.save();
  }

  async findAll(): Promise<Event[]> {
    return this.eventModel.find().exec();
  }

  async update(id: string, updateEventDto: Partial<CreateEventDto>): Promise<Event | null> {
    return this.eventModel.findByIdAndUpdate(id, updateEventDto, { new: true }).exec();
  }

  async remove(id: string): Promise<any> {
    return this.eventModel.findByIdAndDelete(id).exec();
  }
}