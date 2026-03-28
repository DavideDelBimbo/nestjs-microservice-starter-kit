import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger/dist';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filter/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validation pipe for class-validator.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove unknown properties from the payload.
      forbidNonWhitelisted: true, // Throw an error if unknown properties are present.
      transform: true, // Transform payload to DTO class instance.
      transformOptions: { enableImplicitConversion: true }, // Automatically convert primitive types.
    }),
  );

  // Global filters.
  app.useGlobalFilters(new GlobalExceptionFilter());

  // Define swagger configurations.
  const swaggerConfig = new DocumentBuilder()
    .setTitle('nestjs-microservice-starter-kit')
    .setDescription('NestJS Microservice Demo')
    .setVersion('0.0.1')
    .build();

  // Setup swagger document.
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('swagger', app, document, { swaggerOptions: { operationsSorter: 'method' } });

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
