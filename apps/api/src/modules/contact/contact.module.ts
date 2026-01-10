import { Module } from "@nestjs/common";
import { CommonModule } from "../../common/common.module";
import { ContactService } from "./contact.service";
import { ContactController } from "./contact.controller";

@Module({
  imports: [CommonModule],
  controllers: [ContactController],
  providers: [ContactService],
  exports: [ContactService],
})
export class ContactModule {}
