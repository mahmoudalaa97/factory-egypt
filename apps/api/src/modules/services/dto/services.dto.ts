import {
  IsString,
  IsOptional,
  IsArray,
  IsEnum,
  IsInt,
  Min,
  MaxLength,
  MinLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export enum ServiceStatus {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
}

export class CreateServiceDto {
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  @ApiProperty({ description: "Service title" })
  title: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "URL-friendly slug", required: false })
  slug?: string;

  @IsString()
  @MinLength(50)
  @ApiProperty({ description: "Service description" })
  description: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({
    description: "List of features/capabilities",
    required: false,
  })
  features?: string[];

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Icon identifier or URL", required: false })
  icon?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Thumbnail image URL", required: false })
  thumbnail?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({ description: "Gallery image URLs", required: false })
  images?: string[];

  @IsOptional()
  @IsInt()
  @Min(0)
  @ApiProperty({ description: "Display order", required: false, default: 0 })
  order?: number;

  @IsOptional()
  @IsEnum(ServiceStatus)
  @ApiProperty({
    description: "Publication status",
    required: false,
    enum: ServiceStatus,
    default: ServiceStatus.DRAFT,
  })
  status?: ServiceStatus;
}

export class UpdateServiceDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  @ApiProperty({ description: "Service title", required: false })
  title?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "URL-friendly slug", required: false })
  slug?: string;

  @IsOptional()
  @IsString()
  @MinLength(50)
  @ApiProperty({ description: "Service description", required: false })
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({
    description: "List of features/capabilities",
    required: false,
  })
  features?: string[];

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Icon identifier or URL", required: false })
  icon?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Thumbnail image URL", required: false })
  thumbnail?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({ description: "Gallery image URLs", required: false })
  images?: string[];

  @IsOptional()
  @IsInt()
  @Min(0)
  @ApiProperty({ description: "Display order", required: false })
  order?: number;

  @IsOptional()
  @IsEnum(ServiceStatus)
  @ApiProperty({
    description: "Publication status",
    required: false,
    enum: ServiceStatus,
  })
  status?: ServiceStatus;
}
