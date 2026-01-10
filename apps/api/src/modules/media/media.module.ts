import { Module } from "@nestjs/common";
import { CommonModule } from "../../common/common.module";
import { MediaService } from "./media.service";
import { MediaController } from "./media.controller";
import { MulterModule } from "@nestjs/platform-express";

@Module({
  imports: [
    CommonModule,
    MulterModule.register({
      dest: "./uploads",
    }),
  ],
  controllers: [MediaController],
  providers: [MediaService],
  exports: [MediaService],
})
export class MediaModule {}
