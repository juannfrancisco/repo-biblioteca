import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Para que el equipo front pueda integrarse con nuestra api
  const config = new DocumentBuilder()
    .setTitle('API Biblioteca')
    .setDescription('Esta api describe la plataforma de libros')
    .setVersion('1.0')
    .addTag('biblioteca-api')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
