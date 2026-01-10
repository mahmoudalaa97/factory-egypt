import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from "@nestjs/common";
import { SeoService } from "./seo.service";
import { UpdateSeoDto } from "./dto/seo.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";

@ApiTags("SEO")
@Controller("api")
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/seo")
  @ApiOperation({ summary: "Get all SEO settings" })
  @ApiResponse({ status: 200, description: "List of SEO settings" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findAll() {
    return this.seoService.findAll();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/seo/:page")
  @ApiOperation({ summary: "Get SEO settings for page" })
  @ApiResponse({ status: 200, description: "SEO settings" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findOne(@Param("page") page: string) {
    return this.seoService.findOne(page);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Put("admin/seo/:page")
  @ApiOperation({ summary: "Update SEO settings for page" })
  @ApiResponse({ status: 200, description: "SEO settings updated" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async update(
    @Param("page") page: string,
    @Body() updateSeoDto: UpdateSeoDto,
  ) {
    return this.seoService.update(page, updateSeoDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Delete("admin/seo/:page")
  @ApiOperation({ summary: "Reset SEO settings to defaults" })
  @ApiResponse({ status: 200, description: "SEO settings reset" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async remove(@Param("page") page: string) {
    return this.seoService.delete(page);
  }
}
