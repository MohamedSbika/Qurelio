import { 
  Body, Controller, Post, Get, Logger,
  BadRequestException, UseInterceptors, UploadedFiles, 
  HttpException, HttpStatus, Query 
} from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { UploadFilesDto } from 'apps/ingestion/src/dtos/upload-files.dto';
import { IngestDocumentDto } from 'apps/ingestion/src/dtos/ingest-document.dto';
import { IngestFilesDto as IngestFilesFromAzureDto } from 'apps/ingestion/src/dtos/ingest-files.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Express } from 'express';

@Controller('ingest')
export class IngestionController {
  private readonly logger = new Logger(IngestionController.name);

  constructor(private readonly ingestionApiService: IngestionService) {}

  @Post('upload')
  @UseInterceptors(FilesInterceptor('files', 10))
  async uploadAndIngestFiles(
    @UploadedFiles() files: Array<Express.Multer.File>,
    @Body() body: Record<string, any>,
  ) {
    this.logger.log(`Received request to /ingest/upload. Files count: ${files ? files.length : 0}. Body keys: ${Object.keys(body).join(', ')}`);

    if (!files || files.length === 0) {
      this.logger.warn('No files uploaded with the request.');
      throw new BadRequestException('At least one file is required for upload.');
    }

    const containerNameFromBody = body.containerName || 'test-container';
    const metadata: Record<string, any> = {};
    for (const key in body) {
      if (key.startsWith('metadata[') && key.endsWith(']')) {
        const metadataKey = key.substring(9, key.length - 1);
        metadata[metadataKey] = body[key];
      }
    }
    this.logger.log('Parsed metadata from body:', JSON.stringify(metadata));

    const uploadPayload: UploadFilesDto = { 
      containerName: containerNameFromBody,
      metadata,
    };

    const result = await this.ingestionApiService.uploadFiles(files, uploadPayload);

    if (!result.success) {
      this.logger.error(`File upload and ingestion failed. Error: ${result.error}`);
      const status = result.error.includes('AuthenticationFailed') 
        ? HttpStatus.UNAUTHORIZED 
        : result.error.includes('Invalid container name') 
          ? HttpStatus.BAD_REQUEST 
          : HttpStatus.INTERNAL_SERVER_ERROR;
      throw new HttpException(
        {
          status,
          error: result.error || 'Failed to upload and ingest files.',
          details: result.uploadedFiles,
        },
        status,
      );
    }

    this.logger.log(`Files uploaded and ingestion initiated: ${JSON.stringify(result)}`);
    return {
      message: 'Files uploaded to Azure and ingestion process initiated successfully.',
      ...result,
    };
  }

  @Post('document')
  async ingestDocument(@Body() payload: IngestDocumentDto) {
    this.logger.log('Received request to /ingest/document');
    return this.ingestionApiService.ingestDocument(payload);
  }

  @Post('files-from-azure')
  async ingestFilesFromAzure(@Body() payload: IngestFilesFromAzureDto) {
    this.logger.log('Received request to /ingest/files-from-azure');
    return this.ingestionApiService.ingestFiles(payload);
  }

  @Get('collections')
  async getCollections() {
    this.logger.log('Received request to /ingest/collections');
    return this.ingestionApiService.listCollections();
  }

  @Get('collection-content')
  async getCollectionContent(
    @Query('collectionName') collectionName?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    this.logger.log(`Received request to /ingest/collection-content for collection: ${collectionName || 'default'}, limit=${limit || 'default'}, offset=${offset || 'default'}`);
    
    const parsedLimit = limit ? parseInt(limit) : undefined;
    const parsedOffset = offset ? parseInt(offset) : undefined;

    // Validate parsed values
    if (parsedLimit !== undefined && (isNaN(parsedLimit) || parsedLimit < 1)) {
      throw new BadRequestException('Limit must be a positive integer');
    }
    if (parsedOffset !== undefined && (isNaN(parsedOffset) || parsedOffset < 0)) {
      throw new BadRequestException('Offset must be a non-negative integer');
    }

    return this.ingestionApiService.getCollectionContent(collectionName, parsedLimit, parsedOffset);
  }

  @Post('delete-collection-content')
  async deleteCollectionContent(@Body() payload: { collectionName?: string }) {
    this.logger.log(`Received request to /ingest/delete-collection-content for collection: ${payload.collectionName || 'default'}`);
    const result = await this.ingestionApiService.deleteCollectionContent(payload.collectionName);
    if (!result.success) {
      this.logger.error(`Failed to delete collection content: ${result.error}`);
      throw new HttpException(
        {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          error: result.error || 'Failed to delete collection content.',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    this.logger.log(`Collection content deleted successfully: ${JSON.stringify(result)}`);
    return {
      message: `Content of collection "${payload.collectionName || 'my_rag_free_collection'}" deleted successfully.`,
      ...result,
    };
  }
}