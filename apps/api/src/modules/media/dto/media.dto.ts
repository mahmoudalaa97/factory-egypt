import { IsString, IsOptional, IsEnum, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum MediaType {
  IMAGE = 'image',
  DOCUMENT = 'document',
}

export class UpdateMediaDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ description: 'Alt text for SEO', required: false })
  altText?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: 'Folder name', required: false })
  folder?: string;
}
