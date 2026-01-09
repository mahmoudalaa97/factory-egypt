import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: {
      origin: process.env.NODE_ENV === 'production' 
        ? process.env.NEXT_PUBLIC_WEB_URL 
        : ['http://localhost:3000', 'http://localhost:3002'],
      credentials: true,
    },
  });
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  
  const port = process.env.PORT_API || 3001;
  await app.listen(port);
  console.log(`🚀 API server is running on: http://localhost:${port}`);
}
