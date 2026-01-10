import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from "@nestjs/common";
import { MediaService } from "./media.service";
import { UpdateMediaDto } from "./dto/media.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { User } from "../../common/decorators/user.decorator";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
  ApiQuery,
} from "@nestjs/swagger";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";

// Type declaration for Express.Multer.File
declare global {
  namespace Express {
    namespace Multer {
      interface File {
        fieldname: string;
        originalname: string;
        encoding: string;
        mimetype: string;
        size: number;
        destination: string;
        filename: string;
        path: string;
        buffer: Buffer;
      }
    }
  }
}

@ApiTags("Media")
@Controller("api")
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/media")
  @ApiOperation({ summary: "List media files" })
  @ApiQuery({ name: "folder", required: false })
  @ApiQuery({ name: "type", required: false, enum: ["image", "document"] })
  @ApiResponse({ status: 200, description: "List of media files" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findAll(
    @Query("folder") folder?: string,
    @Query("type") type?: "image" | "document",
  ) {
    return this.mediaService.findAll(folder, type);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/media/:id")
  @ApiOperation({ summary: "Get media by ID" })
  @ApiResponse({ status: 200, description: "Media details" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findOne(@Param("id") id: string) {
    return this.mediaService.findOne(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Post("admin/media")
  @ApiOperation({ summary: "Upload media file" })
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        file: { type: "string", format: "binary" },
        folder: { type: "string" },
        altText: { type: "string" },
      },
    },
  })
  @ApiResponse({ status: 201, description: "File uploaded" })
  @ApiResponse({ status: 400, description: "Bad request" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  @UseInterceptors(
    FileInterceptor("file", {
      storage: diskStorage({}),
      limits: {
        fileSize: 10 * 1024 * 1024, // 10MB
      },
    }),
  )
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body("folder") folder?: string,
    @Body("altText") altText?: string,
    @User() user?: any,
  ) {
    if (!file) {
      throw new BadRequestException("No file provided");
    }

    return this.mediaService.upload(file, folder, altText, user.sub);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Put("admin/media/:id")
  @ApiOperation({ summary: "Update media metadata" })
  @ApiResponse({ status: 200, description: "Media updated" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async update(
    @Param("id") id: string,
    @Body() updateMediaDto: UpdateMediaDto,
  ) {
    return this.mediaService.update(id, updateMediaDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Delete("admin/media/:id")
  @ApiOperation({ summary: "Delete media file" })
  @ApiResponse({ status: 200, description: "Media deleted" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async remove(@Param("id") id: string) {
    return this.mediaService.remove(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/media/stats")
  @ApiOperation({ summary: "Get media library statistics" })
  @ApiResponse({ status: 200, description: "Media statistics" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async getStats() {
    return this.mediaService.getStats();
  }
}
