import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../common/prisma.service";
import { UpdateSeoDto } from "./dto/seo.dto";

@Injectable()
export class SeoService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.seoSettings.findMany({
      orderBy: { page: "asc" },
    });
  }

  async findOne(page: string) {
    const seo = await this.prisma.seoSettings.findUnique({
      where: { page },
    });

    if (!seo) {
      // Return default SEO settings
      return {
        page,
        metaTitle: "Factory Egypt - Supplies & Industrial Services",
        metaDescription:
          "Factory Egypt provides electromechanical services including fire fighting, pipelines, fabrication, engineering solutions, and vehicle batteries.",
        ogImage: null,
        keywords: [],
      };
    }

    return seo;
  }

  async update(page: string, updateSeoDto: UpdateSeoDto) {
    // Check if SEO settings exist
    const existing = await this.prisma.seoSettings.findUnique({
      where: { page },
    });

    const data: any = {
      page,
      ...updateSeoDto,
    };

    if (existing) {
      return this.prisma.seoSettings.update({
        where: { id: existing.id },
        data,
      });
    } else {
      return this.prisma.seoSettings.create({
        data,
      });
    }
  }

  async delete(page: string) {
    const existing = await this.prisma.seoSettings.findUnique({
      where: { page },
    });

    if (existing) {
      return this.prisma.seoSettings.delete({
        where: { id: existing.id },
      });
    }

    return null;
  }
}
