// ═══════════════════════════════════════════════════════════════
// Chatbot Service — Main Entry
// ═══════════════════════════════════════════════════════════════
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ logger: true }),
  );

  app.enableCors({
    origin: [
      'https://syarah.com',
      'https://www.syarah.com',
      /\.syarah\.com$/,
      'http://localhost:3000', // dev
    ],
    methods: ['GET', 'POST', 'DELETE'],
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.setGlobalPrefix('api/v1');

  const port = process.env.PORT || 3001;
  await app.listen(port, '0.0.0.0');
  console.log(`🤖 Chatbot service running on port ${port}`);
}
bootstrap();
