import { Module } from '@nestjs/common';
import { ComplianceController } from './compliance.controller';
import { ComplianceService } from './compliance.service';

@Module({
  imports: [],
  controllers: [ComplianceController],
  providers: [ComplianceService],
})
export class ComplianceModule {}
