import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { FileService } from './documents.service';

export interface UploadFilePayload {
  file: {
    originalname: string;
    mimetype: string;
    buffer: { type: 'Buffer'; data: number[] };
    size: number;
  };
  userId?: string;
  standardId?: string; // Optional, for associating with an ISO standard
}

export interface UpdateFilePayload extends UploadFilePayload {
  fileId: string;
  userId: string;
  userName: string;
}

@Controller()
export class FileController {
  constructor(private readonly fileService: FileService) {}

  private parsePayload(payload: UploadFilePayload['file']) {
    return {
      ...payload,
      buffer: Buffer.from(payload.buffer.data),
    };
  }

  @MessagePattern({ cmd: 'upload_document' })
  async uploadFile(@Payload() payload: UploadFilePayload) {
    const file = this.parsePayload(payload.file);
    return this.fileService.upload(file);
  }

  @MessagePattern({ cmd: 'get_all_files' })
  async getAllFiles() {
    return this.fileService.getAllFiles();
  }


  @MessagePattern({ cmd: 'get_file_info' })
  async getFileInfo(@Payload() fileId: string) {
    return this.fileService.getFileInfo(fileId);
  }

  @MessagePattern({ cmd: 'download_file' })
  async downloadFile(@Payload() fileId: string) {
    return this.fileService.download(fileId);
  }

  @MessagePattern({ cmd: 'update_file' })
  async updateFile(@Payload() payload: UpdateFilePayload) {
    const file = this.parsePayload(payload.file);
    return this.fileService.update(payload.fileId, file, { id: payload.userId, firstName: payload.userName.split(' ')[0], lastName: payload.userName.split(' ').slice(1).join(' ') });
  }

  @MessagePattern({ cmd: 'delete_file' })
  async deleteFile(@Payload() fileId: string) {
    return this.fileService.delete(fileId);
  }
}