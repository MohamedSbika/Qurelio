import {
  Controller,
  Delete,
  FileTypeValidator,
  Get,
  HttpCode,
  HttpStatus,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Patch,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from 'libs/shared/guards/auth.guard';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 100 * 1024 * 1024 }), // 100 MB
          new FileTypeValidator({
            fileType:
              /(word|excel|powerpoint|pdf|msword|vnd\.openxmlformats-officedocument\..*)/,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return this.documentsService.uploadFile(file);
  }


  @Get()
  getAllFiles() {
    return this.documentsService.getAllFiles();
  }


  @Get(':id')
  getFileInfo(@Param('id') id: string) {
    return this.documentsService.getFileInfo(id);
  }

  @Get('download/:id')
  @HttpCode(HttpStatus.OK)
  downloadFile(@Param('id') id: string) {
    return this.documentsService.downloadFile(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  updateFile(
    @Param('id') id: string,
    @Req() req,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 100 * 1024 * 1024 }), // 100 MB
        ],
        fileIsRequired: true,
      }),
    )
    file: Express.Multer.File,
  ) {
    return this.documentsService.updateFile(id, file, req.user);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  deleteFile(@Param('id') id: string) {
    return this.documentsService.deleteFile(id);
  }
}
