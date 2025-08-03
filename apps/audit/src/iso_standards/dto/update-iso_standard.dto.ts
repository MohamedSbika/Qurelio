import { PartialType } from '@nestjs/mapped-types';
import { CreateIsoStandardDto } from './create-iso_standard.dto';

export class UpdateIsoStandardDto extends PartialType(CreateIsoStandardDto) {
}
