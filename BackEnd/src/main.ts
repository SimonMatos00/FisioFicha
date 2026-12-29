import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

const app = await NestFactory.create(AppModule);
app.enableShutdownHooks();
const config = app.get(ConfigService);
app.enableCors({ origin: config.getOrThrow<string>('FRONTEND_URL') });
await app.listen(config.getOrThrow<number>('PORT'), 'localhost');
