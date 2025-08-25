import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuditService } from './audit.service';
import { AuditController } from './audit.controller';
import { DatabaseModule } from 'database/database';

@Module({
  imports: [
    ClientsModule.register([
      {
      name: 'AUDIT_CLIENT',
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@rabbitmq:5672'],
        queue: 'audit_queue',
        queueOptions: {
          durable: false},
        },
      },
    ]),
    
    DatabaseModule
  ],
  
  providers: [AuditService],
  controllers: [AuditController],
  exports: [AuditService],

})
export class AuditModule {}
