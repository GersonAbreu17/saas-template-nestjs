import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'; // Importe estes dois
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('SaaS Template')
    .setDescription('Saas Template API description')
    .setVersion('1.0')
    .addTag('auth') // Você pode criar tags para organizar os grupos de rotas
    .addBearerAuth() // Isso já prepara o terreno para quando colocarmos o Clerk
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  // Define a rota onde a documentação ficará disponível (ex: /api)
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
  console.log(`Swagger documentation available at: ${await app.getUrl()}/api`);
}
bootstrap();