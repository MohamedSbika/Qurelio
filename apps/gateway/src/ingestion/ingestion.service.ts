
import { Inject, Injectable, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { ContainerClient } from '@azure/storage-blob';
import { Express } from 'express';
import { IngestDocumentDto } from 'apps/ingestion/src/dtos/ingest-document.dto';
import { IngestFilesDto } from 'apps/ingestion/src/dtos/ingest-files.dto';
import { UploadFilesDto } from 'apps/ingestion/src/dtos/upload-files.dto';

@Injectable()
export class IngestionService {
  private readonly logger = new Logger(IngestionService.name + " (Gateway)");
  private containerClient: ContainerClient;
  private fixedContainerName: string;

  constructor(@Inject('INGESTION_CLIENT') private readonly ingestionClient: ClientProxy) {
    const AZURE_STORAGE_SAS_URL = process.env.AZURE_STORAGE_SAS_URL;
    this.logger.log(`Attempting to initialize ContainerClient with AZURE_STORAGE_SAS_URL: ${AZURE_STORAGE_SAS_URL ? 'provided' : 'MISSING'}`);
    if (!AZURE_STORAGE_SAS_URL) {
      this.logger.error('AZURE_STORAGE_SAS_URL environment variable is not set.');
      throw new Error('AZURE_STORAGE_SAS_URL is required.');
    }
    try {
      this.containerClient = new ContainerClient(AZURE_STORAGE_SAS_URL);
      const urlPath = new URL(AZURE_STORAGE_SAS_URL).pathname;
      this.fixedContainerName = urlPath.substring(urlPath.lastIndexOf('/') + 1);
      this.logger.log(`ContainerClient initialized for container "${this.fixedContainerName}" in Gateway.`);
    } catch (error) {
      this.logger.error(`Error initializing ContainerClient with URL "${AZURE_STORAGE_SAS_URL}": ${error.message}`);
      throw new Error(`AZURE_STORAGE_SAS_URL is invalid: ${error.message}`);
    }
  }

  async ingestDocument(payload: IngestDocumentDto) {
    this.logger.log('GW: Sending ingest_document command');
    return firstValueFrom(this.ingestionClient.send({ cmd: 'ingest_document' }, payload));
  }

  async ingestFiles(payload: IngestFilesDto) {
    this.logger.log('GW: Sending ingest_files command with payload:', JSON.stringify(payload));
    if (payload.containerName !== this.fixedContainerName) {
      this.logger.warn(`GW: Provided container "${payload.containerName}" ignored; using fixed container "${this.fixedContainerName}".`);
      payload.containerName = this.fixedContainerName;
    }
    return firstValueFrom(this.ingestionClient.send({ cmd: 'ingest_files' }, payload));
  }

  async uploadFiles(files: Express.Multer.File[], payload: UploadFilesDto) {
    const uploadedFiles: string[] = [];
    this.logger.log(`GW: Uploading ${files.length} files to container "${this.fixedContainerName}"`);

    try {
      if (payload.containerName !== this.fixedContainerName) {
        this.logger.warn(`GW: Provided container "${payload.containerName}" ignored; using fixed container "${this.fixedContainerName}".`);
      }

      for (const file of files) {
        const safeOriginalName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
        const blobName = `${Date.now()}-${safeOriginalName}`;
        this.logger.log(`GW: Uploading file: ${file.originalname} as ${blobName} (Size: ${file.size} bytes)`);
        const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
        const uploadResponse = await blockBlobClient.upload(file.buffer, file.size, {
          metadata: { originalname: file.originalname, ...payload.metadata },
        });
        this.logger.log(`GW: File ${blobName} uploaded. Status: ${uploadResponse._response.status}`);
        uploadedFiles.push(blobName);
      }

      this.logger.log('GW: Files uploaded to Azure. Initiating ingestion for blobs:', uploadedFiles);
      const ingestPayload: IngestFilesDto = {
        containerName: this.fixedContainerName,
        blobNames: uploadedFiles,
        metadata: payload.metadata,
      };
      const ingestionResult = await this.ingestFiles(ingestPayload);
      if (ingestionResult && (ingestionResult as any).success === false) {
        return { success: false, uploadedFiles, error: (ingestionResult as any).error || 'Ingestion failed.' };
      }
      return { success: true, uploadedFiles };
    } catch (error) {
      this.logger.error('GW: Error uploading files:', error.message, error.stack);
      const azureErrorCode = error.code || (error.details ? error.details.errorCode : undefined);
      const errorMessage = azureErrorCode ? `${error.message} (Azure Code: ${azureErrorCode})` : error.message;
      return { success: false, uploadedFiles, error: errorMessage };
    }
  }

  async listCollections() {
    this.logger.log('GW: Sending list_collections command');
    return firstValueFrom(this.ingestionClient.send({ cmd: 'list_collections' }, {}));
  }

  async getCollectionContent(collectionName?: string, limit: number = 1000000, offset: number = 0) {
    this.logger.log(`GW: Sending get_collection_content command with collection: ${collectionName || 'default'}, limit=${limit}, offset=${offset}`);
    return firstValueFrom(
      this.ingestionClient.send({ cmd: 'get_collection_content' }, { collectionName, limit, offset }),
    );
  }

  async searchDocuments(query: string, k: number = 5, filter?: Record<string, any>) {
    this.logger.log(`GW: Sending search_documents command with query: ${query}`);
    return firstValueFrom(
      this.ingestionClient.send({ cmd: 'search_documents' }, { query, k, filter }),
    );
  }

  async deleteCollectionContent(collectionName?: string) {
    this.logger.log(`GW: Sending delete_collection_content command for collection: ${collectionName || 'default'}`);
    return firstValueFrom(
      this.ingestionClient.send({ cmd: 'delete_collection_content' }, { collectionName }),
    );
  }
}