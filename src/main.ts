import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Define port and global prefix API.
  const port = configService.get<number>('PORT', 3000);
  const globalPrefix = configService.get<string>('API_GLOBAL_PREFIX', '');
  app.setGlobalPrefix(globalPrefix);

  // Validation pipe for class-validator.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove unknown properties from the payload.
      forbidNonWhitelisted: true, // Throw an error if unknown properties are present.
      transform: true, // Transform payload to DTO class instance.
      transformOptions: { enableImplicitConversion: true }, // Automatically convert primitive types.
    }),
  );

  // Swagger/OpenAPI.
  const swaggerEnabled = configService.get<string>('SWAGGER_ENABLED', 'true') === 'true';
  if (swaggerEnabled) {
    // Define swagger path.
    const swaggerPath = configService.get<string>('SWAGGER_PATH', 'api');

    // Define swagger configurations.
    const swaggerConfig = new DocumentBuilder()
      .setTitle(configService.get<string>('APP_TITLE', 'NestJS API'))
      .setDescription(configService.get<string>('APP_DESCRIPTION', 'API documentation'))
      .setVersion(configService.get<string>('APP_VERSION', '1.0.0'))
      .setContact(
        configService.get<string>('APP_CONTACT_NAME', 'John Doe'),
        configService.get<string>('APP_CONTACT_URL', 'www.john-doe.com'),
        configService.get<string>('APP_CONTACT_EMAIL', 'john.doe@reply.it'),
      )
      .addServer(`http://localhost:${port}`, 'Development')
      .build();

    // Setup swagger document.
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup(swaggerPath, app, document, { swaggerOptions: { operationsSorter: 'method' } });
    console.log(`Swagger available at: http://localhost:${port}/${swaggerPath}`);
  }

  // Start microservice.
  await app.listen(port);

  console.log(`Application running on: http://localhost:${port}/${globalPrefix}`);
}

void bootstrap();
