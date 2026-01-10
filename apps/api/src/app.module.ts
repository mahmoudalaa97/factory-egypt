import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ServeStaticModule } from "@nestjs/serve-static";
import { join } from "path";
import { PrismaService } from "./common/prisma.service";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { ServicesModule } from "./modules/services/services.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { ContentModule } from "./modules/content/content.module";
import { ContactModule } from "./modules/contact/contact.module";
import { MediaModule } from "./modules/media/media.module";
import { SeoModule } from "./modules/seo/seo.module";
import { CommonModule } from "./common/common.module";
import { ThrottlerModule } from "./common/guards/throttler.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, "..", "uploads"),
      serveRoot: "/uploads",
    }),
    AuthModule,
    UsersModule,
    ServicesModule,
    ProjectsModule,
    ContentModule,
    ContactModule,
    MediaModule,
    SeoModule,
    CommonModule,
    ThrottlerModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
