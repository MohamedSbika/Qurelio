import { Controller } from '@nestjs/common';
import { Ctx, MessagePattern, Payload, RmqContext } from '@nestjs/microservices';
import { IsoStandardsService } from './iso_standards.service';
import { CreateIsoStandardDto } from '../../../../libs/dtos/audit/create-iso_standard.dto';
import { UpdateIsoStandardDto } from '../../../../libs/dtos/audit/update-iso_standard.dto';
import { IsoStandard } from '../../../../libs/Schemas/iso_standard.schema';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller()
export class IsoStandardsController {
  constructor(private readonly isoStandardsService: IsoStandardsService) {}

   
    @MessagePattern('iso.create')
  create(@Payload() createIsoStandardDto: CreateIsoStandardDto) {
    return this.isoStandardsService.create(createIsoStandardDto);
  }

  @MessagePattern({cmd:'iso.findAll'})
  findAll() : Promise<IsoStandard[]> {
    return this.isoStandardsService.findAll();
  }

  @MessagePattern({cmd:'iso.findOne'})
  findOne(@Payload() payload: {id: string}) {
    return this.isoStandardsService.findOne(payload.id);
  }

  @MessagePattern({cmd:'iso.update'})
  update(@Payload() payload: {id: string,updateIsoStandardDto: UpdateIsoStandardDto},
) : Promise<IsoStandard>{
    return this.isoStandardsService.update(payload.id, payload.updateIsoStandardDto);
  }

  @MessagePattern({cmd:'iso.remove'})
async remove(@Payload() payload: {id: string}): Promise<{ success: boolean }> {
  await this.isoStandardsService.remove(payload.id);
  return { success: true };
}
}
