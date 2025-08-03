import { Module } from '@nestjs/common';
import { ReportService } from './report.service';
import { ReportController } from './report.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DatabaseModule } from 'database/database';
import { MongooseModule } from '@nestjs/mongoose';
import { Report, ReportSchema } from 'apps/report/src/Schemas/report.schema';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([{ name: Report.name, schema: ReportSchema }]),
    ClientsModule.register([
      {
        name: 'REPORT_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
          queue: 'report_queue',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
