import { Module } from "@nestjs/common";
import { CommonModule } from "../../common/common.module";
import { SeoService } from "./seo.service";
import { SeoController } from "./seo.controller";

@Module({
  imports: [CommonModule],
  controllers: [SeoController],
  providers: [SeoService],
  exports: [SeoService],
})
export class SeoModule {}
