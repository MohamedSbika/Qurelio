import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Report, ReportType } from '../../../libs/Schemas/report.schema';
import { AzureStorageService } from 'libs/shared/azure-blob.service'; // Adjust path
import * as puppeteer from 'puppeteer';
import { ChartJSNodeCanvas } from 'chartjs-node-canvas';
import { ChartConfiguration } from 'chart.js';

// Interface for the download method's return type
export interface DownloadedReportResponse {
  buffer: Buffer;
  mimetype: string;
  originalName: string;
}

@Injectable()
export class ReportService {
  private readonly logger = new Logger(ReportService.name);

  constructor(
    @InjectModel(Report.name) private reportModel: Model<Report>,
    private readonly azureStorageService: AzureStorageService,
  ) {}

  async generateAndSaveReport(type: ReportType, reportData: any, standardName: string): Promise<void> {
    const safeStandardName = standardName || 'Untitled-Report';
    
    this.logger.log(`Starting report generation for ${safeStandardName} (${type})`);

    try {
      const pdfBuffer =
        type === ReportType.COMPLIANCE_CHECKLIST
          ? await this.generateCompliancePdf(reportData)
          : await this.generateNonConformityPdf(reportData);
      
      this.logger.log('PDF buffer generated successfully.');

      const fileName = `${type}-${safeStandardName.replace(/\s+/g, '_')}-${Date.now()}.pdf`;
      
      const uploadResult = await this.azureStorageService.uploadBuffer(fileName, pdfBuffer, 'application/pdf');
      this.logger.log(`PDF uploaded to Azure at ${uploadResult.url}`);

      const report = new this.reportModel({
        name: `${type === ReportType.COMPLIANCE_CHECKLIST ? 'Compliance Checklist' : 'Non-Conformity Report'} - ${safeStandardName}`,
        type,
        standardName: safeStandardName,
        downloadUrl: uploadResult.url,
        blobName: uploadResult.blobName,
      });
      await report.save();
      this.logger.log(`Report metadata saved to database.`);

    } catch (error) {
      this.logger.error('Failed to generate or save report:', error.message, error.stack);
      throw error;
    }
  }

  async download(id: string): Promise<DownloadedReportResponse> {
    this.logger.log(`Attempting to download report with ID: ${id}`);
    const reportDoc = await this.reportModel.findById(id).exec();

    if (!reportDoc) {
      this.logger.error(`Report with ID ${id} not found in database.`);
      throw new NotFoundException(`Report with ID ${id} not found.`);
    }

    this.logger.log(`Downloading blob: ${reportDoc.blobName} from Azure.`);
    
    const buffer = await this.azureStorageService.downloadToBuffer(reportDoc.blobName);

    return {
      buffer,
      mimetype: 'application/pdf',
      originalName: reportDoc.name,
    };
  }

  async generateAndReturnPdf(type: ReportType, reportData: any, standardName: string) {
  const safeStandardName = standardName || 'Untitled-Report';
  this.logger.log(`Generating synchronous PDF for download: ${safeStandardName}`);

  // This re-uses your existing PDF generation logic
  const pdfBuffer =
    type === ReportType.COMPLIANCE_CHECKLIST
      ? await this.generateCompliancePdf(reportData)
      : await this.generateNonConformityPdf(reportData);

  const originalName = `${type}-${safeStandardName.replace(/\s+/g, '_')}.pdf`;

  // It returns the file data instead of saving it
  return {
    buffer: pdfBuffer,
    mimetype: 'application/pdf',
    originalName: originalName,
  };
}

  async findAll(): Promise<Report[]> {
    this.logger.log('Fetching all reports from database...');
    return this.reportModel.find().sort({ createdAt: -1 }).exec();
  }

  async delete(id: string): Promise<void> {
    this.logger.log(`Attempting to delete report with ID: ${id}`);
    const report = await this.reportModel.findByIdAndDelete(id).exec();

    if (!report) {
      throw new NotFoundException(`Report with ID ${id} not found.`);
    }

    // Delete the file from Azure Storage
    await this.azureStorageService.deleteFile(report.blobName);
    this.logger.log(`Blob ${report.blobName} for report ${id} deleted from Azure.`);
  }

  // --- Private PDF Generation Helpers ---

  private async generateCompliancePdf(data: any): Promise<Buffer> {
    this.logger.debug(`Generating Compliance PDF with data:`, JSON.stringify(data, null, 2));
    const getStatusColor = (note: number): string => {
        if (note < 45) return '#ef4444'; if (note < 75) return '#f59e0b'; if (note < 100) return '#3b82f6'; return '#10b981';
    };

    const htmlContent = `
        <!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Compliance Report - ${data?.standard?.name || 'N/A'}</title>
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; font-size: 10pt; color: #333; }
            h1, h2, h3, h4 { margin: 0; font-weight: 600; } h1 { font-size: 24pt; color: #1E3A8A; }
            h2 { font-size: 18pt; color: #1D4ED8; margin-top: 30px; border-bottom: 2px solid #D1D5DB; padding-bottom: 10px; }
            h3 { font-size: 14pt; color: #1F2937; margin-bottom: 15px; } h4 { font-size: 11pt; color: #374151; margin-bottom: 5px; }
            .summary-card { background-color: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 12px; padding: 25px; margin-bottom: 30px; }
            .chapter-card { margin-top: 30px; } .article-card { background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; margin-bottom: 15px; padding: 20px; break-inside: avoid; }
            .question-item { border-top: 1px solid #F3F4F6; padding: 15px 0; } .question-item:first-child { border-top: none; padding-top: 0; }
            .progress-bar { width: 100%; background-color: #E5E7EB; border-radius: 99px; height: 10px; } .progress-bar-inner { height: 100%; border-radius: 99px; }
            .question-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; margin-bottom: 8px; }
            .question-text { font-weight: 500; flex-grow: 1; } .question-status { font-weight: bold; white-space: nowrap; font-size: 9pt; padding: 4px 8px; border-radius: 99px; color: white; }
            .observation { background-color: #F9FAFB; border-left: 4px solid #D1D5DB; padding: 10px; margin-top: 10px; font-style: italic; color: #4B5563; }
        </style></head><body>
        <div class="summary-card">
            <h1>Compliance Checklist Report</h1>
            <p style="font-size: 14pt; color: #4B5563; margin-top: 5px;">Standard: <strong>${data?.standard?.name || 'N/A'}</strong></p>
            <p style="font-size: 12pt; margin-top: 20px;">Overall Compliance:</p>
            <div class="progress-bar" style="margin-top: 5px;"><div class="progress-bar-inner" style="width: ${data?.overallCompliance || 0}%; background-color: ${getStatusColor(data?.overallCompliance || 0)};"></div></div>
        </div>
        ${(data?.chapters ?? []).map((chapter: any) => {
            const chapterArticles = (data?.articles ?? []).filter((a: any) => a && (a.chapter?._id || a.chapter) === chapter?._id);
            const chapterQuestions = chapterArticles.flatMap((article: any) => (data?.questions ?? []).filter((q: any) => q && (q.article?._id || q.article) === article?._id));
            const chapterCompliance = chapterQuestions.length > 0 ? Math.round(chapterQuestions.reduce((sum: number, q: any) => sum + (q?.note || 0), 0) / chapterQuestions.length) : 0;
            return `<div class="chapter-card">
              <h2>Chapter ${chapter?.num || 'N/A'}: ${chapter?.name || 'Untitled Chapter'}</h2>
              <p style="font-size: 11pt; margin-bottom: 15px;">Chapter Compliance: <strong>${chapterCompliance}%</strong></p>
              ${chapterArticles.map((article: any) => `
                <div class="article-card">
                  <h3>Article ${article?.num || 'N/A'}: ${article?.name || 'Untitled Article'}</h3>
                  ${(data?.questions ?? []).filter((q: any) => q && (q.article?._id || q.article) === article?._id).map((question: any) => `
                    <div class="question-item">
                      <div class="question-header">
                        <p class="question-text">${question?.number || 'Q?'}: ${question?.qst || 'No question text.'}</p>
                        <span class="question-status" style="background-color: ${getStatusColor(question?.note || 0)};">${(question?.evaluation || 'N/A').replace(/_/g, ' ')}</span>
                      </div>
                      ${question?.observation ? `<div class="observation">${question.observation}</div>` : ''}
                    </div>`).join('') || '<p style="font-style: italic; color: #6B7280;">No questions for this article.</p>'}
                </div>`).join('')}
            </div>`;
        }).join('')}</body></html>`;
    
    const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    try {
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
        await page.emulateMediaType('screen');
        const pdfUint8Array = await page.pdf({ 
            format: 'A4', printBackground: true, displayHeaderFooter: true,
            headerTemplate: `<div style="width: 100%; font-size: 9px; padding: 0 40px; color: #6B7280; text-align: center;">Compliance Report: ${data?.standard?.name || 'N/A'}</div>`,
            footerTemplate: `<div style="width: 100%; font-size: 9px; padding: 0 40px; color: #6B7280; display: flex; justify-content: space-between;"><span>Generated: ${new Date().toLocaleDateString('en-GB')}</span><div>Page <span class="pageNumber"></span> of <span class="totalPages"></span></div></div>`,
            margin: { top: '60px', right: '40px', bottom: '60px', left: '40px' }
        });
        return Buffer.from(pdfUint8Array);
    } finally { 
        await browser.close(); 
    }
  }

  private async generateNonConformityPdf(data: any): Promise<Buffer> {
    this.logger.debug(`Generating Non-Conformity PDF with data:`, JSON.stringify(data, null, 2));
    const chartJSNodeCanvas = new ChartJSNodeCanvas({ width: 600, height: 400, backgroundColour: '#1F2937' });
    const baseRadarOptions: ChartConfiguration = { 
        type: 'radar', data: { labels: [], datasets: [] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { angleLines: { color: 'rgba(255, 255, 255, 0.2)' }, grid: { color: 'rgba(255, 255, 255, 0.2)' }, pointLabels: { color: '#ffffff', font: { size: 12 } }, ticks: { display: false }, min: 0, max: 100 }}} 
    };

    const overallChartConfig: ChartConfiguration = { ...baseRadarOptions, data: { labels: (data?.chapterCompliance ?? []).map((c: any) => `Chap. ${c?.chapterNum}`), datasets: [{ label: 'Compliance', data: (data?.chapterCompliance ?? []).map((c: any) => c?.percentage || 0), backgroundColor: 'rgba(167, 139, 250, 0.2)', borderColor: 'rgba(196, 181, 253, 1)', borderWidth: 2 }] } };
    const overallChartImage = await chartJSNodeCanvas.renderToDataURL(overallChartConfig);
    
    let chapterChartsHtml = '';
    for (const chapter of (data?.chapterCompliance ?? [])) {
        const articleChartConfig: ChartConfiguration = { ...baseRadarOptions, data: { labels: (chapter?.articles ?? []).map((a: any) => `Art. ${a?.articleNum}`), datasets: [{ label: 'Compliance', data: (chapter?.articles ?? []).map((a: any) => a?.percentage || 0), backgroundColor: 'rgba(59, 130, 246, 0.2)', borderColor: 'rgba(96, 165, 250, 1)', borderWidth: 2 }] } };
        const articleChartImage = await chartJSNodeCanvas.renderToDataURL(articleChartConfig);
        chapterChartsHtml += `<div class="report-card"><h3>Chapter ${chapter?.chapterNum || 'N/A'}: ${chapter?.chapter || 'Untitled'}</h3><p>Non-Compliance Rate: <strong>${(100 - (chapter?.percentage || 0)).toFixed(1)}%</strong></p><div class="chart-container"><p class="chart-title">Article Compliance Breakdown</p><img src="${articleChartImage}" alt="Article Chart" /></div></div>`;
    }
    
    const commentsHtml = (data?.comments?.length > 0) ? `<ul>${data.comments.map((comment: any) => `<li>${comment?.text || 'No comment text.'}</li>`).join('')}</ul>` : '<p class="placeholder">No comments provided.</p>';
    const actionsHtml = (data?.actions?.length > 0) ? `<ul>${data.actions.map((action: any) => `<li class="${action?.isCompleted ? 'completed' : ''}"><span class="checkbox">${action?.isCompleted ? '&#10004;' : '&squ;'}</span><span>${action?.text || 'No action text.'}</span></li>`).join('')}</ul>` : '<p class="placeholder">No actions defined.</p>';

    const htmlContent = `
        <!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Non-Conformity Report - ${data?.standardName || 'N/A'}</title>
        <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; font-size: 10pt; color: #333; }
            h1, h2, h3 { font-weight: 600; } h1 { font-size: 24pt; color: #1E3A8A; }
            h2 { font-size: 18pt; color: #1D4ED8; margin-top: 40px; border-bottom: 2px solid #D1D5DB; padding-bottom: 10px; }
            h3 { font-size: 14pt; color: #1F2937; margin-bottom: 15px; }
            .report-card { border: 1px solid #E5E7EB; border-radius: 12px; padding: 25px; margin-top: 20px; break-inside: avoid; }
            .chart-container { text-align: center; background-color: #1F2937; padding: 20px; border-radius: 12px; margin-top: 15px; }
            .chart-container img { max-width: 100%; height: auto; } .chart-title { color: white; font-weight: 500; margin-bottom: 10px; }
            .list-section { margin-top: 30px; padding: 20px; background-color: #F9FAFB; border-radius: 8px; break-inside: avoid; }
            .list-section ul { list-style: none; padding: 0; margin: 0; } .list-section li { display: flex; align-items: flex-start; padding: 8px 0; border-bottom: 1px solid #E5E7EB; }
            .list-section li:last-child { border-bottom: none; } .list-section li.completed span { text-decoration: line-through; color: #6B7280; }
            .list-section .checkbox { font-size: 14pt; margin-right: 12px; color: #3B82F6; } .list-section li.completed .checkbox { color: #10B981; }
            .list-section .placeholder { font-style: italic; color: #6B7280; }
        </style></head><body>
            <h1>Non-Conformity Report</h1>
            <p style="font-size: 14pt; color: #4B5563;">Standard: <strong>${data?.standardName || 'N/A'}</strong></p>
            <div class="report-card"><h3>Overall Compliance Radar</h3><div class="chart-container"><img src="${overallChartImage}" alt="Overall Compliance Chart" /></div></div>
            ${chapterChartsHtml}
            <div class="list-section"><h2>Comments & Observations</h2>${commentsHtml}</div>
            <div class="list-section"><h2>Corrective Action Plan</h2>${actionsHtml}</div>
        </body></html>`;

    const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    try {
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
        await page.emulateMediaType('screen');
        const pdfUint8Array = await page.pdf({ format: 'A4', printBackground: true, displayHeaderFooter: true,
            headerTemplate: `<div style="width: 100%; font-size: 9px; padding: 0 40px; color: #6B7280; text-align: center;">Non-Conformity Report: ${data?.standardName || 'N/A'}</div>`,
            footerTemplate: `<div style="width: 100%; font-size: 9px; padding: 0 40px; color: #6B7280; display: flex; justify-content: space-between;"><span>Generated: ${new Date().toLocaleDateString('en-GB')}</span><div>Page <span class="pageNumber"></span> of <span class="totalPages"></span></div></div>`,
            margin: { top: '60px', right: '40px', bottom: '60px', left: '40px' }
        });
        return Buffer.from(pdfUint8Array);
    } finally {
        await browser.close();
    }
  }
}