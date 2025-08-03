import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateEventDto } from 'apps/event/src/dtos/create-event.dto';
import { first, firstValueFrom } from 'rxjs';

@Injectable()
export class EventService {
    constructor(@Inject('EVENT_CLIENT') private eventClient: ClientProxy,) {}

      async create(createEventDto: CreateEventDto): Promise<any> {
        return firstValueFrom(this.eventClient.send({ cmd: 'create_event' }, { createEventDto}));
      }

      async findAll(): Promise<any> {
        return firstValueFrom(this.eventClient.send({ cmd: 'get_all_events' }, {}));
      }

        async update(id: string, updateEventDto: Partial<any>): Promise<any> {
            return firstValueFrom(this.eventClient.send({ cmd: 'update_event' }, { id, updateEventDto }));
        }

        async remove(id: string): Promise<any> {
            return firstValueFrom(this.eventClient.send({ cmd: 'delete_event' }, { id }));
        }

}
