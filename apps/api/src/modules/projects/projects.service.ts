import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { CreateProjectDto, UpdateProjectDto } from './dto/projects.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(page = 1, limit = 12, serviceSlug?: string, year?: number) {
    const skip = (page - 1) * limit;

    const where: any = { status: 'PUBLISHED' } as any;
    
    if (serviceSlug) {
      where.services = { some: { slug: serviceSlug } };
    }
    
    if (year) {
      where.year = year;
    }

    const [data, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          services: {
            select: {
              id: true,
              title: true,
              slug: true,
            },
          },
        },
      }),
      this.prisma.project.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(slug: string) {
    const project = await this.prisma.project.findUnique({
      where: { slug },
      include: {
        services: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException(`Project with slug "${slug}" not found`);
    }

    if (project.status !== 'PUBLISHED') {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async findOneById(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        services: true,
      },
    });

    if (!project) {
      throw new NotFoundException(`Project with ID "${id}" not found`);
    }

    return project;
  }

  async findAllAdmin(status?: string) {
    const where = status ? { status } as any : undefined;

    return this.prisma.project.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        services: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
      },
    });
  }

  async create(createProjectDto: CreateProjectDto) {
    const { title, serviceIds, ...data } = createProjectDto;

    // Auto-generate slug if not provided
    const slug = data.slug || this.generateSlug(title);

    return this.prisma.project.create({
      data: {
        ...data,
        title,
        slug,
        year: data.year,
        featured: data.featured || false,
        status: data.status || 'DRAFT',
        services: serviceIds
          ? {
              connect: serviceIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        services: true,
      },
    });
  }

  async update(id: string, updateProjectDto: UpdateProjectDto) {
    const { title, serviceIds, ...data } = updateProjectDto;

    // Check if project exists
    await this.findOneById(id);

    // Generate new slug if title changed
    const updateData: any = { ...data };
    if (title) {
      updateData.title = title;
      if (!data.slug) {
        updateData.slug = this.generateSlug(title);
      }
    }

    // Handle service connections
    const updateOperations: any = { data: updateData };
    if (serviceIds) {
      updateOperations.data.services = {
        set: serviceIds.map((id) => ({ id })),
      };
    }

    return this.prisma.project.update({
      where: { id },
      ...updateOperations,
      include: {
        services: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOneById(id);

    return this.prisma.project.update({
      where: { id },
      data: { status: 'ARCHIVED' },
    });
  }

  async delete(id: string) {
    await this.findOneById(id);

    return this.prisma.project.delete({
      where: { id },
    });
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Remove multiple hyphens
      .trim();
  }
}
