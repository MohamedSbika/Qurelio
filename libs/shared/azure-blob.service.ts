import { Injectable, Logger } from '@nestjs/common';
import { ContainerClient } from '@azure/storage-blob';
import { Express } from 'express';

@Injectable()
export class AzureStorageService {
  private readonly logger = new Logger(AzureStorageService.name + " (Gateway)");
  private containerClient: ContainerClient;
  private fixedContainerName: string;

  constructor() {
    const sasUrl = process.env.AZURE_STORAGE_SAS_URL;
    this.logger.log(`Attempting to initialize ContainerClient with AZURE_STORAGE_SAS_URL: ${sasUrl ? 'provided' : 'MISSING'}`);
    if (!sasUrl) {
      this.logger.error('AZURE_STORAGE_SAS_URL is not configured');
      throw new Error('AZURE_STORAGE_SAS_URL is not configured');
    }

    try {
      this.containerClient = new ContainerClient(sasUrl);
      const urlPath = new URL(sasUrl).pathname;
      this.fixedContainerName = urlPath.substring(urlPath.lastIndexOf('/') + 1);
      this.logger.log(`ContainerClient initialized for container "${this.fixedContainerName}" in AzureStorageService.`);
    } catch (error) {
      this.logger.error(`Error initializing ContainerClient with URL "${sasUrl}": ${error.message}`, error.stack);
      throw new Error(`Invalid SAS URL: ${error.message}`);
    }
  }
  public getContainerName(): string {
    return this.fixedContainerName;
  }

  public async uploadFile(
    containerName: string,
    file: Express.Multer.File,
    metadata?: Record<string, string>,
  ): Promise<{ blobName: string; url: string }> {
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
    } catch (error) {
      this.logger.error(`Error uploading file "${file.originalname}": ${error.message}`, error.stack);
      const azureErrorCode = error.code || (error.details ? error.details.errorCode : undefined);
      const errorMessage = azureErrorCode ? `${error.message} (Azure Code: ${azureErrorCode})` : error.message;
      throw new Error(errorMessage);
    }
  }

   public async downloadToBuffer(blobName: string): Promise<Buffer> {
    this.logger.log(`Downloading blob "${blobName}" to a buffer from container "${this.fixedContainerName}"`);
    try {
      const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
      // Use the SDK's built-in method to download directly to a buffer
      const buffer = await blockBlobClient.downloadToBuffer();
      this.logger.log(`Successfully downloaded blob "${blobName}"`);
      return buffer;
    } catch (error) {
      this.logger.error(`Error downloading blob "${blobName}" to buffer: ${error.message}`, error.stack);
      // The SDK will throw a RestError (e.g., for 404 Not Found), which will be caught here.
      throw error;
    }
  }
public async deleteFile(blobName: string): Promise<void> {
    this.logger.log(`Deleting file "${blobName}" from container "${this.fixedContainerName}"`);
    try {
      const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);
      await blockBlobClient.deleteIfExists();
    } catch (error) {
      this.logger.error(`Error deleting file "${blobName}": ${error.message}`, error.stack);
      throw error;
    }
  }

  // Add this new method to your existing AzureStorageService
public async uploadBuffer(fileName: string, buffer: Buffer, mimetype: string): Promise<{ blobName: string; url: string }> {
    this.logger.log(`Uploading buffer as blob "${fileName}"`);
    try {
        const blockBlobClient = this.containerClient.getBlockBlobClient(fileName);
        await blockBlobClient.upload(buffer, buffer.length, {
            blobHTTPHeaders: { blobContentType: mimetype },
        });
        this.logger.log(`Buffer ${fileName} uploaded successfully.`);
        return { blobName: fileName, url: blockBlobClient.url };
    } catch (error) {
        this.logger.error(`Error uploading buffer "${fileName}": ${error.message}`);
        throw error;
    }
  }
  }