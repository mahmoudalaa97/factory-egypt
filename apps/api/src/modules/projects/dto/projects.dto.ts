import {
  IsString,
  IsOptional,
  IsArray,
  IsEnum,
  IsInt,
  Min,
  Max,
  MaxLength,
  MinLength,
  IsBoolean,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export enum ProjectStatus {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export class CreateProjectDto {
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  @ApiProperty({ description: "Project title" })
  title: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "URL-friendly slug", required: false })
  slug?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Client name", required: false })
  client?: string;

  @IsString()
  @MinLength(50)
  @ApiProperty({ description: "Project description" })
  description: string;

  @IsInt()
  @Min(2000)
  @Max(new Date().getFullYear())
  @ApiProperty({ description: "Completion year" })
  year: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({ description: "Service category IDs", required: false })
  serviceIds?: string[];

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ description: "Featured on homepage", required: false })
  featured?: boolean;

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
  @IsEnum(ProjectStatus)
  @ApiProperty({
    description: "Publication status",
    required: false,
    enum: ProjectStatus,
    default: ProjectStatus.DRAFT,
  })
  status?: ProjectStatus;
}

export class UpdateProjectDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  @ApiProperty({ description: "Project title", required: false })
  title?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "URL-friendly slug", required: false })
  slug?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Client name", required: false })
  client?: string;

  @IsOptional()
  @IsString()
  @MinLength(50)
  @ApiProperty({ description: "Project description", required: false })
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(2000)
  @ApiProperty({ description: "Completion year", required: false })
  year?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({ description: "Service category IDs", required: false })
  serviceIds?: string[];

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ description: "Featured on homepage", required: false })
  featured?: boolean;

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
  @IsEnum(ProjectStatus)
  @ApiProperty({
    description: "Publication status",
    required: false,
    enum: ProjectStatus,
  })
  status?: ProjectStatus;
}
