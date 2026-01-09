import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from './common/pipes/validation.pipe';
import { APP_FILTER } from './common/filters/http-exception.filter';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });
  
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalFilters(new APP_FILTER());
  
  await app.listen(3001);
}
