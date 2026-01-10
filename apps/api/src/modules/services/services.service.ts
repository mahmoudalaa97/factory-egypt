import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../../common/prisma.service";
import { CreateServiceDto, UpdateServiceDto } from "./dto/services.dto";

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(onlyPublished = true) {
    return this.prisma.service.findMany({
      where: onlyPublished ? { status: "PUBLISHED" } : undefined,
      orderBy: { order: "asc" },
    });
  }

  async findOne(slug: string) {
    const service = await this.prisma.service.findUnique({
      where: { slug },
      include: {
        projects: {
          where: { status: "PUBLISHED" },
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail: true,
            year: true,
          },
          take: 5,
        },
      },
    });

    if (!service) {
      throw new NotFoundException(`Service with slug "${slug}" not found`);
    }

    if (service.status !== "PUBLISHED") {
      throw new NotFoundException("Service not found");
    }

    return service;
  }

  async findOneById(id: string) {
    const service = await this.prisma.service.findUnique({
      where: { id },
    });

    if (!service) {
      throw new NotFoundException(`Service with ID "${id}" not found`);
    }

    return service;
  }

  async create(createServiceDto: CreateServiceDto) {
    const { title, ...data } = createServiceDto;

    // Auto-generate slug if not provided
    const slug = data.slug || this.generateSlug(title);

    // Check if slug already exists
    const existing = await this.prisma.service.findUnique({
      where: { slug },
    });

    if (existing) {
      throw new BadRequestException("Service with this slug already exists");
    }

    return this.prisma.service.create({
      data: {
        ...data,
        title,
        slug,
        order: data.order || 0,
        status: data.status || "DRAFT",
      },
    });
  }

  async update(id: string, updateServiceDto: UpdateServiceDto) {
    const { title, ...data } = updateServiceDto;

    // Check if service exists
    const existing = await this.findOneById(id);

    // Generate new slug if title changed
    const updateData: any = { ...data };
    if (title) {
      updateData.title = title;
      if (!data.slug) {
        updateData.slug = this.generateSlug(title);
      }
    }

    // Check for projects before deletion
    const projectCount = await this.prisma.project.count({
      where: { services: { some: { id } } },
    });

    return this.prisma.service.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    // Check if service exists
    const existing = await this.findOneById(id);

    // Check for projects using this service
    const projectCount = await this.prisma.project.count({
      where: { services: { some: { id } } },
    });

    if (projectCount > 0) {
      throw new BadRequestException(
        "Cannot delete service with associated projects. Remove projects first.",
      );
    }

    return this.prisma.service.delete({
      where: { id },
    });
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
      .replace(/\s+/g, "-") // Replace spaces with hyphens
      .replace(/-+/g, "-") // Remove multiple hyphens
      .trim();
  }
}
