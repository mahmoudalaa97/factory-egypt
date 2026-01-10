import { Module } from "@nestjs/common";
import { CommonModule } from "../../common/common.module";
import { ContentService } from "./content.service";
import { ContentController } from "./content.controller";

@Module({
  imports: [CommonModule],
  controllers: [ContentController],
  providers: [ContentService],
  exports: [ContentService],
})
export class ContentModule {}
