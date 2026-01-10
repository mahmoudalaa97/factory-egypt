import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../../common/prisma.service";
import { UpdateMediaDto } from "./dto/media.dto";
import * as sharp from "sharp";

@Injectable()
export class MediaService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(folder?: string, type?: "image" | "document") {
    const where: any = {};

    if (folder) {
      where.folder = folder;
    }

    if (type) {
      where.mimeType = {
        startsWith: type === "image" ? "image/" : "application/",
      };
    }

    return this.prisma.media.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const media = await this.prisma.media.findUnique({
      where: { id },
    });

    if (!media) {
      throw new NotFoundException(`Media with ID "${id}" not found`);
    }

    return media;
  }

  async upload(
    file: Express.Multer.File,
    folder: string,
    altText?: string,
    uploadedBy?: string,
  ) {
    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new BadRequestException("File size exceeds maximum of 10MB");
    }

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "application/pdf",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      throw new BadRequestException("File type not allowed");
    }

    // Process image if applicable
    let filename = file.originalname;
    let width: number | undefined;
    let height: number | undefined;

    if (file.mimetype.startsWith("image/")) {
      const buffer = file.buffer;
      const image = sharp(buffer);

      // Get dimensions
      const metadata = await image.metadata();
      width = metadata.width;
      height = metadata.height;

      // Validate max dimensions
      if (width > 4096 || height > 4096) {
        throw new BadRequestException(
          "Image dimensions exceed maximum of 4096x4096",
        );
      }

      // Optimize image (resize if too large, convert to WebP)
      const processed = image
        .resize(Math.min(width, 1920), Math.min(height, 1080), {
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 80 });

      filename = `${Date.now()}-${file.originalname.replace(/\.[^/.]+$/, "")}.webp`;
      const optimizedBuffer = await processed.toBuffer();

      // In production, save to S3 or local storage
      // For now, we'll return the data URL
      const path = `/uploads/${filename}`;

      return this.prisma.media.create({
        data: {
          filename,
          originalName: file.originalname,
          path,
          mimeType: "image/webp",
          size: optimizedBuffer.length,
          width,
          height,
          altText,
          folder: folder || "general",
          uploadedById: uploadedBy,
        },
      });
    }

    // For non-images (PDFs, etc.)
    const path = `/uploads/${Date.now()}-${file.originalname}`;

    return this.prisma.media.create({
      data: {
        filename,
        originalName: file.originalname,
        path,
        mimeType: file.mimetype,
        size: file.size,
        altText,
        folder: folder || "general",
        uploadedById: uploadedBy,
      },
    });
  }

  async update(id: string, updateMediaDto: UpdateMediaDto) {
    await this.findOne(id);

    return this.prisma.media.update({
      where: { id },
      data: updateMediaDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.media.delete({
      where: { id },
    });
  }

  async getStats() {
    const [totalCount, totalSize, byType] = await Promise.all([
      this.prisma.media.count(),
      this.prisma.media.aggregate({ _sum: { size: true } }),
      this.prisma.media.groupBy({
        by: ["mimeType"],
        _count: true,
      }),
    ]);

    return {
      total: totalCount,
      totalSize: totalSize._sum.size || 0,
      byType: byType.map((group) => ({
        type: group.mimeType.startsWith("image/") ? "image" : "document",
        count: group._count,
      })),
    };
  }
}
