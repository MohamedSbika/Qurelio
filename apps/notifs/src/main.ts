import { NestFactory } from '@nestjs/core';
import { NotifsModule } from './notifs.module';

async function bootstrap() {
  const app = await NestFactory.create(NotifsModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
