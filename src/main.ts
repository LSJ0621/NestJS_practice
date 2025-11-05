import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useLogger(app.get(Logger));
  app.useGlobalPipes(
    // classvalidator를 쓰려면 필요
    // whitelist : 실제 정의하지 않은 값들은 못들어오게
    // forbidnonwhitelisted : 화이트 리스트에서 걸리면 에러를 반환
    // typescript 기반으로 타입을 변환하는걸 허용
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
