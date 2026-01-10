import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../common/prisma.service";
import {
  CreateContactDto,
  UpdateContactDto,
  ContactStatus,
} from "./dto/contact.dto";
import { Request } from "express";

@Injectable()
export class ContactService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createContactDto: CreateContactDto, ipAddress: string) {
    const { recaptchaToken, ...data } = createContactDto;

    // In production, verify reCAPTCHA token here
    // For now, we'll skip the verification

    const submission = await this.prisma.contactSubmission.create({
      data: {
        ...data,
        status: "NEW",
        ipAddress,
      },
    });

    // Send email notification (in production)
    // await this.emailService.sendNotification(submission);

    return {
      success: true,
      message: "Thank you for your message. We will get back to you soon.",
      data: submission,
    };
  }

  async findAll(status?: ContactStatus, page = 1, limit = 20) {
    const where = status ? { status } : undefined;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.contactSubmission.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      this.prisma.contactSubmission.count({ where }),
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

  async findOne(id: string) {
    return this.prisma.contactSubmission.findUnique({
      where: { id },
    });
  }

  async updateStatus(id: string, updateContactDto: UpdateContactDto) {
    const updateData: any = {};

    if (updateContactDto.status === "READ") {
      updateData.readAt = new Date();
    }

    return this.prisma.contactSubmission.update({
      where: { id },
      data: {
        ...updateContactDto,
        ...updateData,
      },
    });
  }

  async exportToCSV(status?: ContactStatus, from?: Date, to?: Date) {
    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (from || to) {
      where.createdAt = {};
      if (from) {
        where.createdAt.gte = from;
      }
      if (to) {
        where.createdAt.lte = to;
      }
    }

    const submissions = await this.prisma.contactSubmission.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    // Convert to CSV
    const headers = [
      "ID",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Subject",
      "Status",
      "Created At",
    ];
    const rows = submissions.map((s) => [
      s.id,
      s.name,
      s.email,
      s.phone || "",
      s.company || "",
      s.subject,
      s.status,
      s.createdAt.toISOString(),
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    return {
      data: csv,
      filename: `contact-submissions-${Date.now()}.csv`,
      contentType: "text/csv",
    };
  }
}
