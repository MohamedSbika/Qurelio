import { Injectable } from '@nestjs/common';

@Injectable()
export class ComplianceService {
  getHello(): string {
    return 'Hello World!';
  }
}
