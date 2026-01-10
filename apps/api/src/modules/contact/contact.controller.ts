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
  Headers,
} from "@nestjs/common";
import { ContactService } from "./contact.service";
import { CreateContactDto, UpdateContactDto } from "./dto/contact.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { Public } from "../../common/decorators/public.decorator";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiHeader,
} from "@nestjs/swagger";

@ApiTags("Contact")
@Controller("api")
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Public()
  @Post("contact")
  @ApiOperation({ summary: "Submit contact form" })
  @ApiResponse({ status: 201, description: "Submission received" })
  @ApiResponse({ status: 400, description: "Validation error" })
  async create(
    @Body() createContactDto: CreateContactDto,
    @Headers("x-forwarded-for") ipAddress: string,
  ) {
    return this.contactService.create(createContactDto, ipAddress);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/inquiries")
  @ApiOperation({ summary: "List contact submissions" })
  @ApiQuery({
    name: "status",
    required: false,
    enum: ["NEW", "READ", "ARCHIVED"],
  })
  @ApiQuery({ name: "page", required: false, type: Number, example: 1 })
  @ApiQuery({ name: "limit", required: false, type: Number, example: 20 })
  @ApiResponse({ status: 200, description: "Paginated submissions" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findAll(
    @Query("status") status?: string,
    @Query("page") page = 1,
    @Query("limit") limit = 20,
  ) {
    return this.contactService.findAll(
      status as any,
      typeof page === "string" ? parseInt(page) : page,
      typeof limit === "string" ? parseInt(limit) : limit,
    );
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/inquiries/:id")
  @ApiOperation({ summary: "Get submission details" })
  @ApiResponse({ status: 200, description: "Submission details" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async findOne(@Param("id") id: string) {
    return this.contactService.findOne(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Put("admin/inquiries/:id")
  @ApiOperation({ summary: "Update submission status" })
  @ApiResponse({ status: 200, description: "Status updated" })
  @ApiResponse({ status: 404, description: "Not found" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async update(
    @Param("id") id: string,
    @Body() updateContactDto: UpdateContactDto,
  ) {
    return this.contactService.updateStatus(id, updateContactDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN", "SUPER_ADMIN")
  @Get("admin/inquiries/export")
  @ApiOperation({ summary: "Export submissions to CSV" })
  @ApiQuery({ name: "status", required: false })
  @ApiQuery({ name: "from", required: false, type: Date })
  @ApiQuery({ name: "to", required: false, type: Date })
  @ApiResponse({ status: 200, description: "CSV file" })
  @ApiResponse({ status: 401, description: "Unauthorized" })
  async exportToCSV(
    @Query("status") status?: string,
    @Query("from") from?: Date,
    @Query("to") to?: Date,
  ) {
    return this.contactService.exportToCSV(status as any, from, to);
  }
}
