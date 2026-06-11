import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo global para todos los endpoints
  app.setGlobalPrefix('api');

  // Habilitar CORS
  app.enableCors();

  // Configuración global para validación de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // --- Configuración de Swagger ---
  const config = new DocumentBuilder()
    .setTitle('API de Gestión de Proyectos - JigComp')
    .setDescription('Documentación de la API para el sistema de gestión de proyectos de JigComp Soluciones Informáticas.')
    .setVersion('1.0')
    .addBearerAuth() // Preparado para el JWT futuro
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  // La ruta para acceder a la documentación será /api/docs
  SwaggerModule.setup('api/docs', app, document);
  // --------------------------------

  const puerto = process.env.PORT || 3000;
  await app.listen(puerto);
  console.log(`Servidor backend corriendo en: http://localhost:${puerto}/api`);
  console.log(`Documentación Swagger disponible en: http://localhost:${puerto}/api/docs`);
}
bootstrap();