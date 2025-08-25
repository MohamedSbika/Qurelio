import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ReportService } from './report.service';
import { ReportType } from '../../../libs/Schemas/report.schema';

@Controller()
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @MessagePattern({ cmd: 'generate_compliance_report' })
  handleComplianceReport(@Payload() data: { reportData: any; standardName: string }) {
    // This is a "fire-and-forget" pattern for a background job.
    this.reportService.generateAndSaveReport(
      ReportType.COMPLIANCE_CHECKLIST,
      data.reportData,
      data.standardName,
    );
  }

  @MessagePattern({ cmd: 'generate_non_conformity_report' })
  handleNonConformityReport(@Payload() data: { reportData: any; standardName: string }) {
    // This is a "fire-and-forget" pattern for a background job.
    this.reportService.generateAndSaveReport(
      ReportType.NON_CONFORMITY,
      data.reportData,
      data.standardName,
    );
  }

  @MessagePattern({ cmd: 'find_all_reports' })
  findAllReports() {
    return this.reportService.findAll();
  }

  // --- NEW: Handler for downloading a report ---
  @MessagePattern({ cmd: 'download_report' })
  downloadReport(@Payload() data: { id: string }) {

    return this.reportService.download(data.id);
  }

  @MessagePattern({ cmd: 'generate_and_return_pdf' })
generateAndReturnPdf(@Payload() data: { reportData: any; standardName: string; type: ReportType }) {
  return this.reportService.generateAndReturnPdf(
    data.type,
    data.reportData,
    data.standardName,
  );
}

  // --- NEW: Handler for deleting a report ---
  @MessagePattern({ cmd: 'delete_report' })
  deleteReport(@Payload() data: { id: string }) {
    return this.reportService.delete(data.id);
  }
}