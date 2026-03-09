import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './shared/interceptors/response.interceptor';
import { ValidationPipe } from '@nestjs/common';
import { CustomExceptionFilter } from './shared/filters/custom.exception.filter';
import * as cookieParser from 'cookie-parser';
import { configureCloudinary } from './shared/helpers/cloudinary/cloudinary.helper';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureCloudinary();

  app.setGlobalPrefix('api');
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.useGlobalFilters(new CustomExceptionFilter());
  app.use(cookieParser());
  app.enableCors({
    origin: 'http://localhost:4200',
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
