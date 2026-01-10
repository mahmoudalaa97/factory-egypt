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
import { ServicesService } from "./services.service";
import { CreateServiceDto, UpdateServiceDto } from "./dto/services.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";

@ApiTags("Services")
@Controller("api")
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get("services")
  @ApiOperation({ summary: "List all published services" })
  @ApiResponse({ status: 200, description: "List of services" })
  async findAll() {
    return this.servicesService.findAll(true);
  }

  @Get("services/:slug")
  @ApiOperation({ summary: "Get service by slug" })
  @ApiResponse({ status: 200, description: "Service details with projects" })
  @ApiResponse({ status: 404, description: "Service not found" })
  async findOne(@Param("slug") slug: string) {
    return this.servicesService.findOne(slug);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Post("admin/services")
  @ApiOperation({ summary: "Create new service" })
  @ApiResponse({ status: 201, description: "Service created" })
  @ApiResponse({ status: 400, description: "Bad request" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async create(@Body() createServiceDto: CreateServiceDto) {
    return this.servicesService.create(createServiceDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/services")
  @ApiOperation({ summary: "List all services (admin)" })
  @ApiResponse({ status: 200, description: "List of all services" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findAllAdmin() {
    return this.servicesService.findAll(false);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/services/:id")
  @ApiOperation({ summary: "Get service by ID" })
  @ApiResponse({ status: 200, description: "Service details" })
  @ApiResponse({ status: 404, description: "Service not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findOneAdmin(@Param("id") id: string) {
    return this.servicesService.findOneById(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Put("admin/services/:id")
  @ApiOperation({ summary: "Update service" })
  @ApiResponse({ status: 200, description: "Service updated" })
  @ApiResponse({ status: 404, description: "Service not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async update(
    @Param("id") id: string,
    @Body() updateServiceDto: UpdateServiceDto,
  ) {
    return this.servicesService.update(id, updateServiceDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Delete("admin/services/:id")
  @ApiOperation({ summary: "Delete service" })
  @ApiResponse({ status: 200, description: "Service deleted" })
  @ApiResponse({
    status: 400,
    description: "Cannot delete service with projects",
  })
  @ApiResponse({ status: 404, description: "Service not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async remove(@Param("id") id: string) {
    return this.servicesService.remove(id);
  }
}
