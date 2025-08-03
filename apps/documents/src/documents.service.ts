import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import { FileDocument, File } from './Schemas/document.schema'; // Corrected import
import { AzureStorageService } from 'libs/shared/azure-blob.service';
import { IsoStandardDocument } from 'apps/audit/src/iso_standards/schemas/iso_standard.schema';

type FileInput = {
  originalname: string;
  mimetype: string;
  buffer: Buffer;
  size: number;
};

// Interface for the download method's return type
export interface DownloadedFileResponse {
  buffer: Buffer;
  mimetype: string;
  originalName: string;
}

@Injectable()
export class FileService {
  private readonly logger = new Logger(FileService.name);

  constructor(
    @InjectModel(File.name) private readonly fileModel: Model<FileDocument>,
    private readonly azureStorageService: AzureStorageService,
  ) {}

  async upload(file: FileInput, standardId?: string): Promise<FileDocument> {
    const uniqueBlobName = `${uuidv4()}-${file.originalname}`;
    this.logger.log(`Uploading ${uniqueBlobName} to Azure...`);

    const { url, blobName } = await this.azureStorageService.uploadBuffer(
      uniqueBlobName,
      file.buffer,
      file.mimetype,
    );

    const newFile = new this.fileModel({
      originalName: file.originalname,
      blobName: blobName,
      url: url,
      mimetype: file.mimetype,
      size: file.size,
      containerName: this.azureStorageService.getContainerName(),
    });

    return newFile.save();
  }

  async getAllFiles(): Promise<FileDocument[]> {
    return this.fileModel
      .find()
      .populate({ path: 'updateHistory.userId', select: 'name email' })
      .populate({ path: 'lastUpdatedBy.userId', select: 'name email' })
      .exec();
  }


  async getFileInfo(id: string): Promise<FileDocument> {
    const fileDoc = await this.fileModel
      .findById(id)
      .populate({ path: 'updateHistory.userId', select: 'name email' })
      .populate({ path: 'lastUpdatedBy.userId', select: 'name email' })
      .exec();

    if (!fileDoc) {
      throw new NotFoundException(`File with ID ${id} not found.`);
    }
    return fileDoc;
  }

  /**
   * Downloads a file by its ID.
   * @param id - The ID of the file to download.
   * @returns A promise that resolves to an object containing the file buffer, mimetype, and original name.
   * @throws {NotFoundException} If the file with the specified ID is not found.
   */
  async download(id: string): Promise<DownloadedFileResponse> {
    this.logger.log(`Attempting to download file with ID: ${id}`);
    const fileDoc = await this.fileModel.findById(id).exec();

    if (!fileDoc) {
      this.logger.error(`File with ID ${id} not found in database.`);
      throw new NotFoundException(`File with ID ${id} not found.`);
    }

    this.logger.log(`Downloading blob: ${fileDoc.blobName} from Azure.`);
    
    // Assumes azureStorageService has a method to download a blob to a buffer.
    const buffer = await this.azureStorageService.downloadToBuffer(
      fileDoc.blobName,
    );

    return {
      buffer,
      mimetype: fileDoc.mimetype,
      originalName: fileDoc.originalName,
    };
  }

  async update(id: string, file: FileInput, user: any): Promise<FileDocument> {
    const existingFile = await this.fileModel.findById(id).exec();
    if (!existingFile) {
      throw new NotFoundException(`File with ID ${id} not found.`);
    }

    this.logger.log(`Deleting old blob: ${existingFile.blobName}`);
    await this.azureStorageService.deleteFile(existingFile.blobName);

    const newBlobName = `${uuidv4()}-${file.originalname}`;
    this.logger.log(`Uploading new blob: ${newBlobName}`);
    const { url, blobName } = await this.azureStorageService.uploadBuffer(
      newBlobName,
      file.buffer,
      file.mimetype,
    );

    const updateRecord = {
      userId: user.id,
      userName: `${user.firstName} ${user.lastName}`, 
      updatedAt: new Date(),
    };

    const updatedFile = await this.fileModel.findByIdAndUpdate(
      id,
      {
        originalName: file.originalname,
        blobName: blobName,
        url: url,
        mimetype: file.mimetype,
        size: file.size,
        lastUpdatedBy: updateRecord,
        $push: { updateHistory: updateRecord },
      },
      { new: true },
    ).exec();

    if (!updatedFile) {
      throw new NotFoundException(`File with ID ${id} not found after update.`);
    }
    return updatedFile;
  }

  async delete(id: string): Promise<{ message: string }> {
    const fileDoc = await this.fileModel.findByIdAndDelete(id).exec();
    if (!fileDoc) {
      throw new NotFoundException(`File with ID ${id} not found.`);
    }

    await this.azureStorageService.deleteFile(fileDoc.blobName);
    this.logger.log(`Successfully deleted file ${fileDoc.originalName} (ID: ${id})`);
    return { message: `File ${fileDoc.originalName} deleted successfully.` };
  }
}