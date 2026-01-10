import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: {
      origin:
        process.env.NODE_ENV === "production"
          ? process.env.NEXT_PUBLIC_WEB_URL
          : ["http://localhost:3000", "http://localhost:3002"],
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

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle("Factory Egypt API")
    .setDescription(
      "REST API for Factory Egypt Corporate Website CMS\n\n" +
        "## Authentication\n" +
        "Most admin endpoints require Bearer token authentication.\n" +
        "1. Login via POST /api/auth/login to get access token\n" +
        "2. Use the token in Authorization header: `Bearer <token>`\n\n" +
        "## Base URL\n" +
        "- Development: http://localhost:3001\n" +
        "- Production: https://api.factoryegypt.com\n\n" +
        "## Endpoints\n" +
        "- Public endpoints: No authentication required\n" +
        "- Admin endpoints: Require Bearer token authentication",
    )
    .setVersion("1.0.0")
    .setContact(
      "Factory Egypt Support",
      "https://factoryegypt.com",
      "info@factoryegypt.com",
    )
    .setLicense("MIT", "https://opensource.org/licenses/MIT")
    .addServer("http://localhost:3001", "Development Server")
    .addServer("https://api.factoryegypt.com", "Production Server")
    .addBearerAuth(
      {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        name: "JWT",
        description: "Enter JWT token",
        in: "header",
      },
      "JWT-auth",
    )
    .addTag("Auth", "Authentication endpoints")
    .addTag("Services", "Service management endpoints")
    .addTag("Projects", "Project management endpoints")
    .addTag("Content", "Content management (milestones, clients, page content)")
    .addTag("Contact", "Contact form submissions")
    .addTag("Media", "Media library management")
    .addTag("SEO", "SEO settings management")
    .addTag("Users", "User management")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api", app, document);

  // Export OpenAPI JSON for Postman import
  const fs = require("fs");
  const path = require("path");
  const outputPath = path.join(__dirname, "..", "..", "swagger-spec.json");
  fs.writeFileSync(outputPath, JSON.stringify(document, null, 2));
  console.log(`📄 OpenAPI spec exported to: ${outputPath}`);

  const port = process.env.PORT_API || 3001;
  await app.listen(port);
  console.log(`🚀 API server is running on: http://localhost:${port}`);
  console.log(
    `📚 API documentation available at: http://localhost:${port}/api`,
  );
}

bootstrap().catch((err) => {
  console.error("Failed to start API server:", err);
  process.exit(1);
});
