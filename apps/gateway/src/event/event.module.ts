import { Module } from '@nestjs/common';
import { EventService } from './event.service';
import { EventController } from './event.controller';
import { DatabaseModule } from 'database/database';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
          isGlobal: true,
          envFilePath: '.env',
        }),
        JwtModule.registerAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => {
            const secret = configService.get<string>('SECRET');
            if (!secret) {
              throw new Error('JWT SECRET is not defined in environment variables');
            }
            return {
              secret: secret,
              signOptions: { expiresIn: '1h' },
            };
          },
        }),
        ClientsModule.register([
          {
            name: 'EVENT_CLIENT',
            transport: Transport.RMQ,
            options: { 
              urls: [process.env.RABBITMQ_URL || 'amqp://hadil:hadil123@localhost:5672'],
              queue: 'event_queue',
              queueOptions: {
                noAck: false,
                durable: true
              },
            },
          },
        ]),
        DatabaseModule,
      ],
  controllers: [EventController],
  providers: [EventService],
})
export class EventModule {}
