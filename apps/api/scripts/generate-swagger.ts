import { NestFactory } from "@nestjs/core";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "../src/app.module";
import * as fs from "fs";
import * as path from "path";

async function generateSwagger() {
  console.log("🔄 Generating Swagger/OpenAPI specification...");

  const app = await NestFactory.create(AppModule, {
    logger: false,
  });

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

  // Export as JSON (OpenAPI 3.0)
  const outputDir = path.join(__dirname, "..", "..", "docs");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const jsonPath = path.join(outputDir, "openapi.json");
  fs.writeFileSync(jsonPath, JSON.stringify(document, null, 2));
  console.log(`✅ OpenAPI JSON exported to: ${jsonPath}`);

  // Export as YAML (optional, for better readability)
  const yaml = require("js-yaml");
  const yamlPath = path.join(outputDir, "openapi.yaml");
  fs.writeFileSync(yamlPath, yaml.dump(document, { lineWidth: -1 }));
  console.log(`✅ OpenAPI YAML exported to: ${yamlPath}`);

  // Create a Postman collection
  const postmanCollection = {
    info: {
      name: "Factory Egypt API",
      description: document.info.description,
      version: document.info.version,
      schema:
        "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    },
    auth: {
      type: "bearer",
      bearer: [
        {
          key: "token",
          value: "{{jwt_token}}",
          type: "string",
        },
      ],
    },
    variable: [
      {
        key: "baseUrl",
        value: "http://localhost:3001",
        type: "string",
      },
      {
        key: "jwt_token",
        value: "",
        type: "string",
      },
    ],
    item: [],
  };

  // Convert OpenAPI paths to Postman collection items
  const tags: any = {};
  for (const [path, methods] of Object.entries(document.paths)) {
    for (const [method, operation] of Object.entries(methods as any)) {
      const op = operation as any;
      const tag = op.tags?.[0] || "Other";
      if (!tags[tag]) {
        tags[tag] = {
          name: tag,
          item: [],
        };
      }

      const request: any = {
        name: op.summary || path,
        request: {
          method: method.toUpperCase(),
          header: [],
          url: {
            raw: `{{baseUrl}}${path}`,
            host: ["{{baseUrl}}"],
            path: path.split("/").filter(Boolean),
          },
        },
      };

      // Add auth if required
      if (op.security) {
        request.request.auth = {
          type: "bearer",
          bearer: [
            {
              key: "token",
              value: "{{jwt_token}}",
              type: "string",
            },
          ],
        };
      }

      // Add request body if present
      if (op.requestBody) {
        request.request.header.push({
          key: "Content-Type",
          value: "application/json",
        });
        const schema = op.requestBody.content?.["application/json"]?.schema;
        if (schema) {
          request.request.body = {
            mode: "raw",
            raw: JSON.stringify(
              generateExampleFromSchema(schema, document.components?.schemas),
              null,
              2,
            ),
            options: {
              raw: {
                language: "json",
              },
            },
          };
        }
      }

      tags[tag].item.push(request);
    }
  }

  postmanCollection.item = Object.values(tags);

  const postmanPath = path.join(outputDir, "postman-collection.json");
  fs.writeFileSync(postmanPath, JSON.stringify(postmanCollection, null, 2));
  console.log(`✅ Postman collection exported to: ${postmanPath}`);

  console.log("\n📚 Documentation files generated successfully!");
  console.log("\n📖 How to use:");
  console.log("1. Import postman-collection.json into Postman");
  console.log("2. Set the 'baseUrl' variable to your API URL");
  console.log("3. Login via /api/auth/login to get JWT token");
  console.log("4. Set the 'jwt_token' variable with the received token");
  console.log("5. All authenticated requests will use the token automatically");

  await app.close();
  process.exit(0);
}

function generateExampleFromSchema(schema: any, components: any): any {
  if (schema.$ref) {
    const refName = schema.$ref.split("/").pop();
    return generateExampleFromSchema(components[refName], components);
  }

  if (schema.type === "object") {
    const example: any = {};
    if (schema.properties) {
      for (const [key, prop] of Object.entries(schema.properties as any)) {
        example[key] = generateExampleFromSchema(prop, components);
      }
    }
    return example;
  }

  if (schema.type === "array") {
    return [generateExampleFromSchema(schema.items, components)];
  }

  if (schema.example !== undefined) {
    return schema.example;
  }

  switch (schema.type) {
    case "string":
      return schema.format === "email"
        ? "user@example.com"
        : schema.format === "date-time"
          ? new Date().toISOString()
          : "string";
    case "number":
    case "integer":
      return 0;
    case "boolean":
      return false;
    default:
      return null;
  }
}

generateSwagger().catch((error) => {
  console.error("❌ Error generating Swagger documentation:", error);
  process.exit(1);
});
