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
} from "@nestjs/common";
import { ProjectsService } from "./projects.service";
import { CreateProjectDto, UpdateProjectDto } from "./dto/projects.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from "@nestjs/swagger";

@ApiTags("Projects")
@Controller("api")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get("projects")
  @ApiOperation({ summary: "List published projects" })
  @ApiQuery({
    name: "service",
    required: false,
    description: "Filter by service slug",
  })
  @ApiQuery({ name: "year", required: false, description: "Filter by year" })
  @ApiQuery({ name: "page", required: false, type: Number, example: 1 })
  @ApiQuery({ name: "limit", required: false, type: Number, example: 12 })
  @ApiResponse({ status: 200, description: "Paginated list of projects" })
  async findAll(
    @Query("page") page = 1,
    @Query("limit") limit = 12,
    @Query("service") serviceSlug?: string,
    @Query("year") year?: number,
  ) {
    return this.projectsService.findAll(
      typeof page === "string" ? parseInt(page) : page,
      typeof limit === "string" ? parseInt(limit) : limit,
      serviceSlug,
      year,
    );
  }

  @Get("projects/:slug")
  @ApiOperation({ summary: "Get project by slug" })
  @ApiResponse({ status: 200, description: "Project details with services" })
  @ApiResponse({ status: 404, description: "Project not found" })
  async findOne(@Param("slug") slug: string) {
    return this.projectsService.findOne(slug);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Post("admin/projects")
  @ApiOperation({ summary: "Create new project" })
  @ApiResponse({ status: 201, description: "Project created" })
  @ApiResponse({ status: 400, description: "Bad request" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async create(@Body() createProjectDto: CreateProjectDto) {
    return this.projectsService.create(createProjectDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/projects")
  @ApiOperation({ summary: "List all projects (admin)" })
  @ApiQuery({
    name: "status",
    required: false,
    enum: ["DRAFT", "PUBLISHED", "ARCHIVED"],
  })
  @ApiResponse({ status: 200, description: "List of all projects" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findAllAdmin(@Query("status") status?: string) {
    return this.projectsService.findAllAdmin(status);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/projects/:id")
  @ApiOperation({ summary: "Get project by ID" })
  @ApiResponse({ status: 200, description: "Project details" })
  @ApiResponse({ status: 404, description: "Project not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findOneAdmin(@Param("id") id: string) {
    return this.projectsService.findOneById(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Put("admin/projects/:id")
  @ApiOperation({ summary: "Update project" })
  @ApiResponse({ status: 200, description: "Project updated" })
  @ApiResponse({ status: 404, description: "Project not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async update(
    @Param("id") id: string,
    @Body() updateProjectDto: UpdateProjectDto,
  ) {
    return this.projectsService.update(id, updateProjectDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Delete("admin/projects/:id")
  @ApiOperation({ summary: "Archive project" })
  @ApiResponse({ status: 200, description: "Project archived" })
  @ApiResponse({ status: 404, description: "Project not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async remove(@Param("id") id: string) {
    return this.projectsService.remove(id);
  }
}
