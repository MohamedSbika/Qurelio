import {
  Controller,
  Post,
  Body,
  Res,
  HttpStatus,
  Delete,
  Param,
  Get,
  StreamableFile,
} from '@nestjs/common';
import { Response } from 'express';
import { ReportService } from './report.service';

@Controller('reports')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  /**
   * Lance la génération d'un rapport en arrière-plan (ne retourne pas de fichier).
   */
  @Post('compliance')
  generateComplianceReport(@Body() payload: any, @Res() res: Response) {
    this.reportService.generateComplianceReport(payload);
    res.status(HttpStatus.ACCEPTED).json({
      message: 'La génération du rapport de conformité a été lancée.',
    });
  }

  /**
   * Lance la génération d'un rapport en arrière-plan (ne retourne pas de fichier).
   */
  @Post('non-conformity')
  generateNonConformityReport(@Body() payload: any, @Res() res: Response) {
    this.reportService.generateNonConformityReport(payload);
    res.status(HttpStatus.ACCEPTED).json({
      message: 'La génération du rapport de non-conformité a été lancée.',
    });
  }

  /**
   * Récupère la liste de tous les rapports sauvegardés.
   */
  @Get()
  async findAllReports() {
    return this.reportService.findAllReports();
  }

  /**
   * Endpoint pour le téléchargement IMMÉDIAT.
   * C'est cet endpoint que votre bouton "Save as PDF" doit appeler.
   */
  @Post('download')
  async downloadPdf(
    @Body() payload: any,
    @Res({ passthrough: true }) res: Response,
  ) {
    const fileData = await this.reportService.downloadGeneratedPdf(payload);

    const buffer = Buffer.from(fileData.buffer.data);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${fileData.originalName}"`,
    );

    return new StreamableFile(buffer);
  }

  /**
   * Télécharge un rapport EXISTANT à partir de son ID.
   */
  @Get(':id/download')
  async downloadExistingReport(
    @Param('id') id: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const fileData = await this.reportService.downloadReport(id);

    const buffer = Buffer.from(fileData.buffer.data);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${fileData.originalName}"`,
    );

    return new StreamableFile(buffer);
  }

  /**
   * Supprime un rapport à partir de son ID.
   */
  @Delete(':id')
  async deleteReport(@Param('id') id: string) {
    return this.reportService.deleteReport(id);
  }
}