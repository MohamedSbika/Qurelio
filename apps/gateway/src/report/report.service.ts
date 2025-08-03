import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ReportService {
  constructor(@Inject('REPORT_CLIENT') private readonly reportClient: ClientProxy) {}

  // This function is for starting a background job. It remains unchanged.
  generateComplianceReport(payload: any) {
    this.reportClient.emit({ cmd: 'generate_compliance_report' }, payload);
  }
  
  // This function is for starting a background job. It remains unchanged.
  generateNonConformityReport(payload: any) {
    this.reportClient.emit({ cmd: 'generate_non_conformity_report' }, payload);
  }

  // This function is for getting the list of all saved reports. It remains unchanged.
  async findAllReports() {
    return firstValueFrom(
      this.reportClient.send({ cmd: 'find_all_reports' }, {})
    );
  }

  // --- NEW: Method for the immediate download feature ---
  // This calls the microservice and waits for the generated PDF data to be returned.
  async downloadGeneratedPdf(payload: any) {
    return firstValueFrom(
      this.reportClient.send({ cmd: 'generate_and_return_pdf' }, payload),
    );
  }

  // --- NEW: Method to download an existing report by its ID ---
  async downloadReport(id: string) {
    return firstValueFrom(
        this.reportClient.send({ cmd: 'download_report' }, { id })
    );
  }

  // --- NEW: Method to delete a report by its ID ---
  async deleteReport(id: string) {
    return firstValueFrom(
      this.reportClient.send({ cmd: 'delete_report' }, { id })
    );
  }
}