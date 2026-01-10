import { Module } from "@nestjs/common";
import { CommonModule } from "../../common/common.module";
import { UserService } from "./users.service";
import { UserController } from "./users.controller";

@Module({
  imports: [CommonModule],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UsersModule {}
