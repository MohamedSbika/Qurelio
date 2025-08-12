import { Injectable } from '@nestjs/common';

@Injectable()
export class NotifsService {
  getHello(): string {
    return 'Hello World!';
  }
}
