
import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { IngestionService } from './ingestion.service';
import { IngestFilesDto } from '../../../libs/dtos/ingestion/ingest-files.dto';
import { IngestDocumentDto } from '../../../libs/dtos/ingestion/ingest-document.dto';
import { UploadFilesDto } from '../../../libs/dtos/ingestion/upload-files.dto';

@Controller()
export class IngestionController {
  private readonly logger = new Logger(IngestionController.name);

  constructor(private readonly ingestionService: IngestionService) {}

  @MessagePattern({ cmd: 'ingest_document' })
  async ingestDocument(@Payload() payload: IngestDocumentDto) {
    this.logger.log('Received ingest_document command');
    return this.ingestionService.ingestDocument(payload.content, payload.metadata);
  }

  @MessagePattern({ cmd: 'ingest_files' })
  async ingestFiles(@Payload() payload: IngestFilesDto) {
    this.logger.log('Received ingest_files command');
    return this.ingestionService.ingestFilesFromAzure(payload.containerName, payload.blobNames, payload.metadata);
  }

  @MessagePattern({ cmd: 'upload_files' })
  async uploadFiles(@Payload() { files, payload }: { files: Express.Multer.File[]; payload: UploadFilesDto }) {
    this.logger.log('Received upload_files command');
    return this.ingestionService.uploadFiles(files, payload.containerName, payload.metadata);
  }

  @MessagePattern({ cmd: 'list_collections' })
  async listCollections() {
    this.logger.log('Received list_collections command');
    return this.ingestionService.listCollections();
  }

  @MessagePattern({ cmd: 'get_collection_content' })
  async getCollectionContent(@Payload() payload: { collectionName?: string; limit?: number; offset?: number }) {
    this.logger.log(`Received get_collection_content command with payload: ${JSON.stringify(payload)}`);
    return this.ingestionService.getCollectionContent(payload.collectionName, payload.limit, payload.offset);
  }

  @MessagePattern({ cmd: 'search_documents' })
  async searchDocuments(@Payload() payload: { query: string; k?: number; filter?: Record<string, any> }) {
    this.logger.log(`Received search_documents command with query: ${payload.query}`);
    return this.ingestionService.searchDocuments(payload.query, payload.k, payload.filter);
  }
  
  @MessagePattern({ cmd: 'delete_collection_content' })
  async deleteCollectionContent(@Payload() payload: { collectionName?: string }) {
    this.logger.log(`Received delete_collection_content command for collection: ${payload.collectionName || 'default'}`);
    return this.ingestionService.deleteCollectionContent(payload.collectionName);
  }
}