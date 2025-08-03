import { Module } from '@nestjs/common';
import { AuditModule } from './audit/audit.module';
import { AuditController } from './audit/audit.controller';
import { JwtService } from '@nestjs/jwt';
import { DatabaseModule } from 'database/database';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { IngestionModule } from './ingestion/ingestion.module';
import { IngestionController } from './ingestion/ingestion.controller';
import { ChatbotModule } from './chatbot/chatbot.module';
import { EventModule } from './event/event.module';
import { ReportModule } from './report/report.module';
import { NotifsModule } from './notifs/notifs.module';
import { DocumentsModule } from './documents/documents.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AuditModule, DatabaseModule, AuthModule, IngestionModule, ChatbotModule, EventModule, ReportModule, NotifsModule, DocumentsModule
  ],
  controllers: [ ],
  providers: [],
})
export class GatewayModule {}
