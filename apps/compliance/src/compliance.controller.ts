import { Controller, Get } from '@nestjs/common';
import { ComplianceService } from './compliance.service';

@Controller()
export class ComplianceController {
  constructor(private readonly complianceService: ComplianceService) {}

  @Get()
  getHello(): string {
    return this.complianceService.getHello();
  }
}
