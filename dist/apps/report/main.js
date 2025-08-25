/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/report/src/report.controller.ts":
/*!**********************************************!*\
  !*** ./apps/report/src/report.controller.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const report_service_1 = __webpack_require__(/*! ./report.service */ "./apps/report/src/report.service.ts");
const report_schema_1 = __webpack_require__(/*! ../../../libs/Schemas/report.schema */ "./libs/Schemas/report.schema.ts");
let ReportController = class ReportController {
    reportService;
    constructor(reportService) {
        this.reportService = reportService;
    }
    handleComplianceReport(data) {
        this.reportService.generateAndSaveReport(report_schema_1.ReportType.COMPLIANCE_CHECKLIST, data.reportData, data.standardName);
    }
    handleNonConformityReport(data) {
        this.reportService.generateAndSaveReport(report_schema_1.ReportType.NON_CONFORMITY, data.reportData, data.standardName);
    }
    findAllReports() {
        return this.reportService.findAll();
    }
    downloadReport(data) {
        return this.reportService.download(data.id);
    }
    generateAndReturnPdf(data) {
        return this.reportService.generateAndReturnPdf(data.type, data.reportData, data.standardName);
    }
    deleteReport(data) {
        return this.reportService.delete(data.id);
    }
};
exports.ReportController = ReportController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'generate_compliance_report' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "handleComplianceReport", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'generate_non_conformity_report' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "handleNonConformityReport", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'find_all_reports' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "findAllReports", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'download_report' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "downloadReport", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'generate_and_return_pdf' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "generateAndReturnPdf", null);
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: 'delete_report' }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReportController.prototype, "deleteReport", null);
exports.ReportController = ReportController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof report_service_1.ReportService !== "undefined" && report_service_1.ReportService) === "function" ? _a : Object])
], ReportController);


/***/ }),

/***/ "./apps/report/src/report.module.ts":
/*!******************************************!*\
  !*** ./apps/report/src/report.module.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const report_controller_1 = __webpack_require__(/*! ./report.controller */ "./apps/report/src/report.controller.ts");
const report_service_1 = __webpack_require__(/*! ./report.service */ "./apps/report/src/report.service.ts");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
const database_1 = __webpack_require__(/*! database/database */ "./libs/database/src/index.ts");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const report_schema_1 = __webpack_require__(/*! ../../../libs/Schemas/report.schema */ "./libs/Schemas/report.schema.ts");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
let ReportModule = class ReportModule {
};
exports.ReportModule = ReportModule;
exports.ReportModule = ReportModule = __decorate([
    (0, common_1.Module)({
        imports: [
            database_1.DatabaseModule,
            mongoose_1.MongooseModule.forFeature([{ name: report_schema_1.Report.name, schema: report_schema_1.ReportSchema }]),
            microservices_1.ClientsModule.register([
                {
                    name: 'REPORT_CLIENT',
                    transport: microservices_1.Transport.RMQ,
                    options: {
                        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
                        queue: 'report_queue',
                        queueOptions: {
                            durable: true,
                        },
                    },
                },
            ]),
        ],
        controllers: [report_controller_1.ReportController],
        providers: [report_service_1.ReportService, azure_blob_service_1.AzureStorageService],
    })
], ReportModule);


/***/ }),

/***/ "./apps/report/src/report.service.ts":
/*!*******************************************!*\
  !*** ./apps/report/src/report.service.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ReportService_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
const report_schema_1 = __webpack_require__(/*! ../../../libs/Schemas/report.schema */ "./libs/Schemas/report.schema.ts");
const azure_blob_service_1 = __webpack_require__(/*! libs/shared/azure-blob.service */ "./libs/shared/azure-blob.service.ts");
const puppeteer = __webpack_require__(/*! puppeteer */ "puppeteer");
const chartjs_node_canvas_1 = __webpack_require__(/*! chartjs-node-canvas */ "chartjs-node-canvas");
let ReportService = ReportService_1 = class ReportService {
    reportModel;
    azureStorageService;
    logger = new common_1.Logger(ReportService_1.name);
    constructor(reportModel, azureStorageService) {
        this.reportModel = reportModel;
        this.azureStorageService = azureStorageService;
    }
    async generateAndSaveReport(type, reportData, standardName) {
        const safeStandardName = standardName || 'Untitled-Report';
        this.logger.log(`Starting report generation for ${safeStandardName} (${type})`);
        try {
            const pdfBuffer = type === report_schema_1.ReportType.COMPLIANCE_CHECKLIST
                ? await this.generateCompliancePdf(reportData)
                : await this.generateNonConformityPdf(reportData);
            this.logger.log('PDF buffer generated successfully.');
            const fileName = `${type}-${safeStandardName.replace(/\s+/g, '_')}-${Date.now()}.pdf`;
            const uploadResult = await this.azureStorageService.uploadBuffer(fileName, pdfBuffer, 'application/pdf');
            this.logger.log(`PDF uploaded to Azure at ${uploadResult.url}`);
            const report = new this.reportModel({
                name: `${type === report_schema_1.ReportType.COMPLIANCE_CHECKLIST ? 'Compliance Checklist' : 'Non-Conformity Report'} - ${safeStandardName}`,
                type,
                standardName: safeStandardName,
                downloadUrl: uploadResult.url,
                blobName: uploadResult.blobName,
            });
            await report.save();
            this.logger.log(`Report metadata saved to database.`);
        }
        catch (error) {
            this.logger.error('Failed to generate or save report:', error.message, error.stack);
            throw error;
        }
    }
    async download(id) {
        this.logger.log(`Attempting to download report with ID: ${id}`);
        const reportDoc = await this.reportModel.findById(id).exec();
        if (!reportDoc) {
            this.logger.error(`Report with ID ${id} not found in database.`);
            throw new common_1.NotFoundException(`Report with ID ${id} not found.`);
        }
        this.logger.log(`Downloading blob: ${reportDoc.blobName} from Azure.`);
        const buffer = await this.azureStorageService.downloadToBuffer(reportDoc.blobName);
        return {
            buffer,
            mimetype: 'application/pdf',
            originalName: reportDoc.name,
        };
    }
    async generateAndReturnPdf(type, reportData, standardName) {
        const safeStandardName = standardName || 'Untitled-Report';
        this.logger.log(`Generating synchronous PDF for download: ${safeStandardName}`);
        const pdfBuffer = type === report_schema_1.ReportType.COMPLIANCE_CHECKLIST
            ? await this.generateCompliancePdf(reportData)
            : await this.generateNonConformityPdf(reportData);
        const originalName = `${type}-${safeStandardName.replace(/\s+/g, '_')}.pdf`;
        return {
            buffer: pdfBuffer,
            mimetype: 'application/pdf',
            originalName: originalName,
        };
    }
    async findAll() {
        this.logger.log('Fetching all reports from database...');
        return this.reportModel.find().sort({ createdAt: -1 }).exec();
    }
    async delete(id) {
        this.logger.log(`Attempting to delete report with ID: ${id}`);
        const report = await this.reportModel.findByIdAndDelete(id).exec();
        if (!report) {
            throw new common_1.NotFoundException(`Report with ID ${id} not found.`);
        }
        await this.azureStorageService.deleteFile(report.blobName);
        this.logger.log(`Blob ${report.blobName} for report ${id} deleted from Azure.`);
    }
    async generateCompliancePdf(data) {
        this.logger.debug(`Generating Compliance PDF with data:`, JSON.stringify(data, null, 2));
        const getStatusColor = (note) => {
            if (note < 45)
                return '#ef4444';
            if (note < 75)
                return '#f59e0b';
            if (note < 100)
                return '#3b82f6';
            return '#10b981';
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
        ${(data?.chapters ?? []).map((chapter) => {
            const chapterArticles = (data?.articles ?? []).filter((a) => a && (a.chapter?._id || a.chapter) === chapter?._id);
            const chapterQuestions = chapterArticles.flatMap((article) => (data?.questions ?? []).filter((q) => q && (q.article?._id || q.article) === article?._id));
            const chapterCompliance = chapterQuestions.length > 0 ? Math.round(chapterQuestions.reduce((sum, q) => sum + (q?.note || 0), 0) / chapterQuestions.length) : 0;
            return `<div class="chapter-card">
              <h2>Chapter ${chapter?.num || 'N/A'}: ${chapter?.name || 'Untitled Chapter'}</h2>
              <p style="font-size: 11pt; margin-bottom: 15px;">Chapter Compliance: <strong>${chapterCompliance}%</strong></p>
              ${chapterArticles.map((article) => `
                <div class="article-card">
                  <h3>Article ${article?.num || 'N/A'}: ${article?.name || 'Untitled Article'}</h3>
                  ${(data?.questions ?? []).filter((q) => q && (q.article?._id || q.article) === article?._id).map((question) => `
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
        }
        finally {
            await browser.close();
        }
    }
    async generateNonConformityPdf(data) {
        this.logger.debug(`Generating Non-Conformity PDF with data:`, JSON.stringify(data, null, 2));
        const chartJSNodeCanvas = new chartjs_node_canvas_1.ChartJSNodeCanvas({ width: 600, height: 400, backgroundColour: '#1F2937' });
        const baseRadarOptions = {
            type: 'radar', data: { labels: [], datasets: [] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { angleLines: { color: 'rgba(255, 255, 255, 0.2)' }, grid: { color: 'rgba(255, 255, 255, 0.2)' }, pointLabels: { color: '#ffffff', font: { size: 12 } }, ticks: { display: false }, min: 0, max: 100 } } }
        };
        const overallChartConfig = { ...baseRadarOptions, data: { labels: (data?.chapterCompliance ?? []).map((c) => `Chap. ${c?.chapterNum}`), datasets: [{ label: 'Compliance', data: (data?.chapterCompliance ?? []).map((c) => c?.percentage || 0), backgroundColor: 'rgba(167, 139, 250, 0.2)', borderColor: 'rgba(196, 181, 253, 1)', borderWidth: 2 }] } };
        const overallChartImage = await chartJSNodeCanvas.renderToDataURL(overallChartConfig);
        let chapterChartsHtml = '';
        for (const chapter of (data?.chapterCompliance ?? [])) {
            const articleChartConfig = { ...baseRadarOptions, data: { labels: (chapter?.articles ?? []).map((a) => `Art. ${a?.articleNum}`), datasets: [{ label: 'Compliance', data: (chapter?.articles ?? []).map((a) => a?.percentage || 0), backgroundColor: 'rgba(59, 130, 246, 0.2)', borderColor: 'rgba(96, 165, 250, 1)', borderWidth: 2 }] } };
            const articleChartImage = await chartJSNodeCanvas.renderToDataURL(articleChartConfig);
            chapterChartsHtml += `<div class="report-card"><h3>Chapter ${chapter?.chapterNum || 'N/A'}: ${chapter?.chapter || 'Untitled'}</h3><p>Non-Compliance Rate: <strong>${(100 - (chapter?.percentage || 0)).toFixed(1)}%</strong></p><div class="chart-container"><p class="chart-title">Article Compliance Breakdown</p><img src="${articleChartImage}" alt="Article Chart" /></div></div>`;
        }
        const commentsHtml = (data?.comments?.length > 0) ? `<ul>${data.comments.map((comment) => `<li>${comment?.text || 'No comment text.'}</li>`).join('')}</ul>` : '<p class="placeholder">No comments provided.</p>';
        const actionsHtml = (data?.actions?.length > 0) ? `<ul>${data.actions.map((action) => `<li class="${action?.isCompleted ? 'completed' : ''}"><span class="checkbox">${action?.isCompleted ? '&#10004;' : '&squ;'}</span><span>${action?.text || 'No action text.'}</span></li>`).join('')}</ul>` : '<p class="placeholder">No actions defined.</p>';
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
        }
        finally {
            await browser.close();
        }
    }
};
exports.ReportService = ReportService;
exports.ReportService = ReportService = ReportService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(report_schema_1.Report.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof azure_blob_service_1.AzureStorageService !== "undefined" && azure_blob_service_1.AzureStorageService) === "function" ? _b : Object])
], ReportService);


/***/ }),

/***/ "./libs/Schemas/report.schema.ts":
/*!***************************************!*\
  !*** ./libs/Schemas/report.schema.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportSchema = exports.Report = exports.ReportType = void 0;
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const mongoose_2 = __webpack_require__(/*! mongoose */ "mongoose");
var ReportType;
(function (ReportType) {
    ReportType["COMPLIANCE_CHECKLIST"] = "ComplianceChecklist";
    ReportType["NON_CONFORMITY"] = "NonConformity";
    ReportType["OTHERS"] = "Others";
})(ReportType || (exports.ReportType = ReportType = {}));
let Report = class Report extends mongoose_2.Document {
    name;
    type;
    standardName;
    downloadUrl;
    blobName;
};
exports.Report = Report;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ReportType }),
    __metadata("design:type", String)
], Report.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "standardName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "downloadUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Report.prototype, "blobName", void 0);
exports.Report = Report = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Report);
exports.ReportSchema = mongoose_1.SchemaFactory.createForClass(Report);


/***/ }),

/***/ "./libs/database/src/database.module.ts":
/*!**********************************************!*\
  !*** ./libs/database/src/database.module.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DatabaseModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const mongoose_1 = __webpack_require__(/*! @nestjs/mongoose */ "@nestjs/mongoose");
const dotenv = __webpack_require__(/*! dotenv */ "dotenv");
dotenv.config();
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            mongoose_1.MongooseModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    uri: configService.get('MONGODB_URI'),
                    ssl: true,
                    retryWrites: true,
                    w: 'majority',
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        exports: [mongoose_1.MongooseModule],
    })
], DatabaseModule);


/***/ }),

/***/ "./libs/database/src/index.ts":
/*!************************************!*\
  !*** ./libs/database/src/index.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(/*! ./database.module */ "./libs/database/src/database.module.ts"), exports);


/***/ }),

/***/ "./libs/shared/azure-blob.service.ts":
/*!*******************************************!*\
  !*** ./libs/shared/azure-blob.service.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AzureStorageService_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AzureStorageService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const storage_blob_1 = __webpack_require__(/*! @azure/storage-blob */ "@azure/storage-blob");
let AzureStorageService = AzureStorageService_1 = class AzureStorageService {
    logger = new common_1.Logger(AzureStorageService_1.name + " (Gateway)");
    containerClient;
    fixedContainerName;
    constructor() {
        const sasUrl = process.env.AZURE_STORAGE_SAS_URL;
        this.logger.log(`Attempting to initialize ContainerClient with AZURE_STORAGE_SAS_URL: ${sasUrl ? 'provided' : 'MISSING'}`);
        if (!sasUrl) {
            this.logger.error('AZURE_STORAGE_SAS_URL is not configured');
            throw new Error('AZURE_STORAGE_SAS_URL is not configured');
        }
        try {
            this.containerClient = new storage_blob_1.ContainerClient(sasUrl);
            const urlPath = new URL(sasUrl).pathname;
            this.fixedContainerName = urlPath.substring(urlPath.lastIndexOf('/') + 1);
            this.logger.log(`ContainerClient initialized for container "${this.fixedContainerName}" in AzureStorageService.`);
        }
        catch (error) {
            this.logger.error(`Error initializing ContainerClient with URL "${sasUrl}": ${error.message}`, error.stack);
            throw new Error(`Invalid SAS URL: ${error.message}`);
        }
    }
    getContainerName() {
        return this.fixedContainerName;
    }
    async uploadFile(containerName, file, metadata) {
        if (containerName !== this.fixedContainerName) {
            this.logger.warn(`Provided container "${containerName}" ignored; using fixed container "${this.fixedContainerName}".`);
            containerName = this.fixedContainerName;
        }
        this.logger.log(`Uploading file "${file.originalname}" to container "${this.fixedContainerName}"`);
        try {
            const blobName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;
            const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
            const uploadResponse = await blockBlobClient.upload(file.buffer, file.size, {
                metadata,
                blobHTTPHeaders: {
                    blobContentType: file.mimetype,
                },
            });
            this.logger.log(`File ${blobName} uploaded successfully. Status: ${uploadResponse._response.status}`);
            return {
                blobName,
                url: blockBlobClient.url,
            };
        }
        catch (error) {
            this.logger.error(`Error uploading file "${file.originalname}": ${error.message}`, error.stack);
            const azureErrorCode = error.code || (error.details ? error.details.errorCode : undefined);
            const errorMessage = azureErrorCode ? `${error.message} (Azure Code: ${azureErrorCode})` : error.message;
            throw new Error(errorMessage);
        }
    }
    async downloadToBuffer(blobName) {
        this.logger.log(`Downloading blob "${blobName}" to a buffer from container "${this.fixedContainerName}"`);
        try {
            const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
            const buffer = await blockBlobClient.downloadToBuffer();
            this.logger.log(`Successfully downloaded blob "${blobName}"`);
            return buffer;
        }
        catch (error) {
            this.logger.error(`Error downloading blob "${blobName}" to buffer: ${error.message}`, error.stack);
            throw error;
        }
    }
    async deleteFile(blobName) {
        this.logger.log(`Deleting file "${blobName}" from container "${this.fixedContainerName}"`);
        try {
            const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
            await blockBlobClient.deleteIfExists();
        }
        catch (error) {
            this.logger.error(`Error deleting file "${blobName}": ${error.message}`, error.stack);
            throw error;
        }
    }
    async uploadBuffer(fileName, buffer, mimetype) {
        this.logger.log(`Uploading buffer as blob "${fileName}"`);
        try {
            const blockBlobClient = this.containerClient.getBlockBlobClient(fileName);
            await blockBlobClient.upload(buffer, buffer.length, {
                blobHTTPHeaders: { blobContentType: mimetype },
            });
            this.logger.log(`Buffer ${fileName} uploaded successfully.`);
            return { blobName: fileName, url: blockBlobClient.url };
        }
        catch (error) {
            this.logger.error(`Error uploading buffer "${fileName}": ${error.message}`);
            throw error;
        }
    }
};
exports.AzureStorageService = AzureStorageService;
exports.AzureStorageService = AzureStorageService = AzureStorageService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AzureStorageService);


/***/ }),

/***/ "@azure/storage-blob":
/*!**************************************!*\
  !*** external "@azure/storage-blob" ***!
  \**************************************/
/***/ ((module) => {

module.exports = require("@azure/storage-blob");

/***/ }),

/***/ "@nestjs/common":
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),

/***/ "@nestjs/config":
/*!*********************************!*\
  !*** external "@nestjs/config" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),

/***/ "@nestjs/core":
/*!*******************************!*\
  !*** external "@nestjs/core" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),

/***/ "@nestjs/microservices":
/*!****************************************!*\
  !*** external "@nestjs/microservices" ***!
  \****************************************/
/***/ ((module) => {

module.exports = require("@nestjs/microservices");

/***/ }),

/***/ "@nestjs/mongoose":
/*!***********************************!*\
  !*** external "@nestjs/mongoose" ***!
  \***********************************/
/***/ ((module) => {

module.exports = require("@nestjs/mongoose");

/***/ }),

/***/ "chartjs-node-canvas":
/*!**************************************!*\
  !*** external "chartjs-node-canvas" ***!
  \**************************************/
/***/ ((module) => {

module.exports = require("chartjs-node-canvas");

/***/ }),

/***/ "dotenv":
/*!*************************!*\
  !*** external "dotenv" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("dotenv");

/***/ }),

/***/ "mongoose":
/*!***************************!*\
  !*** external "mongoose" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("mongoose");

/***/ }),

/***/ "puppeteer":
/*!****************************!*\
  !*** external "puppeteer" ***!
  \****************************/
/***/ ((module) => {

module.exports = require("puppeteer");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!*********************************!*\
  !*** ./apps/report/src/main.ts ***!
  \*********************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const report_module_1 = __webpack_require__(/*! ./report.module */ "./apps/report/src/report.module.ts");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const microservices_1 = __webpack_require__(/*! @nestjs/microservices */ "@nestjs/microservices");
async function bootstrap() {
    const app = await core_1.NestFactory.create(report_module_1.ReportModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [
                process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672',
            ],
            queue: 'report_queue',
            noAck: true,
            queueOptions: {
                durable: true,
            },
            persistent: true,
        },
    });
    app.useLogger(['log', 'debug', 'error', 'warn']);
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
        whitelist: true,
        forbidNonWhitelisted: true,
    }));
    console.log(process.env.MONGO_URI);
    await app.startAllMicroservices();
    const port = 3009;
    await app.listen(port);
    console.log('Report microservice is listening on RabbitMQ');
    const logger = new common_1.Logger('Bootstrap');
    logger.log('Connecting to RabbitMQ...');
}
bootstrap();

})();

/******/ })()
;