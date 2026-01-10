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
import { ContentService } from "./content.service";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { Public } from "../../common/decorators/public.decorator";
import { User } from "../../common/decorators/user.decorator";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";

@ApiTags("Content")
@Controller("api")
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Public()
  @Get("content/:page")
  @ApiOperation({ summary: "Get page content" })
  @ApiResponse({ status: 200, description: "Page content with sections" })
  @ApiResponse({ status: 404, description: "Page not found" })
  async getPageContent(@Param("page") page: string) {
    return this.contentService.getPageContent(page);
  }

  @Public()
  @Get("milestones")
  @ApiOperation({ summary: "Get visible milestones" })
  @ApiResponse({ status: 200, description: "List of milestones" })
  async getMilestones() {
    return this.contentService.getMilestones();
  }

  @Public()
  @Get("clients")
  @ApiOperation({ summary: "Get visible client logos" })
  @ApiResponse({ status: 200, description: "List of clients" })
  async getClients() {
    return this.contentService.getClients();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Post("admin/content/:page/:section")
  @ApiOperation({ summary: "Update page content section" })
  @ApiResponse({ status: 200, description: "Content updated" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async updatePageContent(
    @Param("page") page: string,
    @Param("section") section: string,
    @Body("content") content: any,
    @User() user: any,
  ) {
    return this.contentService.updatePageContent(
      page,
      section,
      content,
      user.sub,
    );
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/milestones")
  @ApiOperation({ summary: "List all milestones (admin)" })
  @ApiResponse({ status: 200, description: "List of milestones" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async getMilestonesAdmin() {
    return this.contentService.getMilestonesAdmin();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Post("admin/milestones")
  @ApiOperation({ summary: "Create milestone" })
  @ApiResponse({ status: 201, description: "Milestone created" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async createMilestone(@Body() data: any) {
    return this.contentService.createMilestone(data);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Put("admin/milestones/:id")
  @ApiOperation({ summary: "Update milestone" })
  @ApiResponse({ status: 200, description: "Milestone updated" })
  @ApiResponse({ status: 404, description: "Milestone not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async updateMilestone(@Param("id") id: string, @Body() data: any) {
    return this.contentService.updateMilestone(id, data);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Delete("admin/milestones/:id")
  @ApiOperation({ summary: "Delete milestone" })
  @ApiResponse({ status: 200, description: "Milestone deleted" })
  @ApiResponse({ status: 404, description: "Milestone not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async deleteMilestone(@Param("id") id: string) {
    return this.contentService.deleteMilestone(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/clients")
  @ApiOperation({ summary: "List all clients (admin)" })
  @ApiResponse({ status: 200, description: "List of clients" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async getClientsAdmin() {
    return this.contentService.getClientsAdmin();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Post("admin/clients")
  @ApiOperation({ summary: "Create client" })
  @ApiResponse({ status: 201, description: "Client created" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async createClient(@Body() data: any) {
    return this.contentService.createClient(data);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Put("admin/clients/:id")
  @ApiOperation({ summary: "Update client" })
  @ApiResponse({ status: 200, description: "Client updated" })
  @ApiResponse({ status: 404, description: "Client not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async updateClient(@Param("id") id: string, @Body() data: any) {
    return this.contentService.updateClient(id, data);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Delete("admin/clients/:id")
  @ApiOperation({ summary: "Delete client" })
  @ApiResponse({ status: 200, description: "Client deleted" })
  @ApiResponse({ status: 404, description: "Client not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async deleteClient(@Param("id") id: string) {
    return this.contentService.deleteClient(id);
  }
}
