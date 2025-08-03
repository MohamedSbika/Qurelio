import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { AzureStorageService } from 'libs/shared/azure-blob.service';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class DocumentsService {
  constructor(@Inject('REPORT_SERVICE') private readonly client: ClientProxy,
  
    private readonly azureStorageService: AzureStorageService, // 👈 Inject it
) {}

  async uploadFile(file: Express.Multer.File) {
  const payload = {
    file: {
      originalname: file.originalname,
      mimetype: file.mimetype,
      buffer: file.buffer, // This will be serialized as { type: 'Buffer', data: [...] }
      size: file.size,
    },
  };
  return firstValueFrom(this.client.send({ cmd: 'upload_document' }, payload));
}

  getAllFiles() {
    return firstValueFrom(this.client.send({ cmd: 'get_all_files' }, {}));
  }


  getFileInfo(id: string) {
    return firstValueFrom(this.client.send({ cmd: 'get_file_info' }, id));
  }

  downloadFile(id: string) {
    return firstValueFrom(this.client.send({ cmd: 'download_file' }, id));
  }

  updateFile(id: string, file: Express.Multer.File, user: any) {
    const payload = {
      fileId: id,
      file,
      userId: user.id,
      userName: user.name,
    };
    return firstValueFrom(this.client.send({ cmd: 'update_file' }, payload));
  }

  deleteFile(id: string) {
    return firstValueFrom(this.client.send({ cmd: 'delete_file' }, id));
  }
}
