import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { EventService } from './event.service';
import { CreateEventDto } from '../../../libs/dtos/event/create-event.dto';

@Controller()
export class EventController {
  constructor(private readonly eventService: EventService) {}

  // The payload will contain the DTO and the user object from the gateway
  @MessagePattern({ cmd: 'create_event' })
  @UsePipes(new ValidationPipe())
  create(@Payload() payload: { createEventDto: CreateEventDto }) {
    return this.eventService.create(payload.createEventDto);
  }

  @MessagePattern({ cmd: 'get_all_events' })
  findAll() {
    return this.eventService.findAll();
  }
  
  @MessagePattern({ cmd: 'update_event' })
  @UsePipes(new ValidationPipe())
  update(@Payload() payload: { id: string; updateEventDto: Partial<CreateEventDto> }) {
    return this.eventService.update(payload.id, payload.updateEventDto);
  }
  
  @MessagePattern({ cmd: 'delete_event' })
  remove(@Payload() payload: { id: string }) {
    return this.eventService.remove(payload.id);
  }
}