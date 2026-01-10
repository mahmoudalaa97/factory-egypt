import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../common/prisma.service";

@Injectable()
export class ContentService {
  constructor(private readonly prisma: PrismaService) {}

  async getPageContent(page: string) {
    const pageContents = await this.prisma.pageContent.findMany({
      where: { page },
      orderBy: { section: "asc" },
    });

    const sections: any = {};
    let meta: any = null;

    for (const pc of pageContents) {
      if (pc.metaTitle || pc.metaDesc || pc.ogImage) {
        meta = {
          title: pc.metaTitle,
          description: pc.metaDesc,
          ogImage: pc.ogImage,
        };
      }
      try {
        if (typeof pc.content === "string") {
          sections[pc.section] = JSON.parse(pc.content);
        } else {
          sections[pc.section] = pc.content;
        }
      } catch {
        sections[pc.section] = pc.content;
      }
    }

    return {
      page,
      sections,
      meta,
    };
  }

  async updatePageContent(
    page: string,
    section: string,
    content: any,
    userId: string,
  ) {
    // Check if content exists
    const where: any = {
      page,
      section,
    };

    const existing = await this.prisma.pageContent.findFirst({
      where,
    });

    const contentStr =
      typeof content === "string" ? content : JSON.stringify(content);

    if (existing) {
      return this.prisma.pageContent.update({
        where: { id: existing.id },
        data: {
          content: contentStr,
          updatedById: userId,
          updatedAt: new Date(),
        },
      });
    } else {
      return this.prisma.pageContent.create({
        data: {
          page,
          section,
          content: contentStr,
          updatedById: userId,
        },
      });
    }
  }

  async getMilestones() {
    return this.prisma.milestone.findMany({
      where: { isVisible: true },
      orderBy: [{ year: "asc" }, { order: "asc" }],
    });
  }

  async getMilestonesAdmin() {
    return this.prisma.milestone.findMany({
      orderBy: [{ year: "asc" }, { order: "asc" }],
    });
  }

  async createMilestone(data: any) {
    return this.prisma.milestone.create({
      data,
    });
  }

  async updateMilestone(id: string, data: any) {
    await this.prisma.milestone.findUniqueOrThrow({
      where: { id },
    });

    return this.prisma.milestone.update({
      where: { id },
      data,
    });
  }

  async deleteMilestone(id: string) {
    await this.prisma.milestone.findUniqueOrThrow({
      where: { id },
    });

    return this.prisma.milestone.delete({
      where: { id },
    });
  }

  async getClients() {
    return this.prisma.client.findMany({
      where: { isVisible: true },
      orderBy: { order: "asc" },
    });
  }

  async getClientsAdmin() {
    return this.prisma.client.findMany({
      orderBy: { order: "asc" },
    });
  }

  async createClient(data: any) {
    return this.prisma.client.create({
      data,
    });
  }

  async updateClient(id: string, data: any) {
    await this.prisma.client.findUniqueOrThrow({
      where: { id },
    });

    return this.prisma.client.update({
      where: { id },
      data,
    });
  }

  async deleteClient(id: string) {
    await this.prisma.client.findUniqueOrThrow({
      where: { id },
    });

    return this.prisma.client.delete({
      where: { id },
    });
  }
}
