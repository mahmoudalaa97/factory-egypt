import {
  IsString,
  IsOptional,
  IsArray,
  IsEmail,
  MinLength,
  MaxLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateSeoDto {
  @IsOptional()
  @IsString()
  @MinLength(10)
  @MaxLength(60)
  @ApiProperty({ description: "SEO meta title", required: false })
  metaTitle?: string;

  @IsOptional()
  @IsString()
  @MinLength(50)
  @MaxLength(160)
  @ApiProperty({ description: "SEO meta description", required: false })
  metaDescription?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Open Graph image URL", required: false })
  ogImage?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({ description: "SEO keywords", required: false })
  keywords?: string[];
}
