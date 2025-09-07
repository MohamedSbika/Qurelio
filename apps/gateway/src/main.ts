import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './qms_dashboard_api_gateway.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { rateLimit } from 'express-rate-limit';
import * as dotenv from 'dotenv';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);
  app.use(rateLimit({
    windowMs: 60 * 1000,
    max: 100,
  }));
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
    stopAtFirstError: true,
  }));

  // Swagger config
  const config = new DocumentBuilder()
    .setTitle('QMS API Gateway')
    .setDescription('Documentation Swagger pour les routes de l’API Gateway')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  const logger = new Logger('Bootstrap');
  logger.log(`🚀 API Gateway is running on http://localhost:${port}`);
  logger.log(`📖 Swagger docs available at http://localhost:${port}/api`);
}

bootstrap();
