import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './qms_dashboard_api_gateway.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger, ValidationPipe } from '@nestjs/common';
import { rateLimit } from 'express-rate-limit';
import * as dotenv from 'dotenv';
dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);
  app.use(rateLimit({
    windowMs: 60 * 1000, max: 100,}),
  );

  app.enableCors();
  app.useGlobalPipes(new ValidationPipe());
  const port = 3001; // Ensure this is not conflicting
  await app.listen(port);
  console.log(`🚀 API Gateway is running on http://localhost:${port}`);
  const logger = new Logger('Bootstrap');
logger.log(`Starting service on ${port}`);
}


bootstrap();