import {
  IsString,
  IsOptional,
  IsEmail,
  MinLength,
  MaxLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export enum ContactStatus {
  NEW = "NEW",
  READ = "READ",
  ARCHIVED = "ARCHIVED",
}

export class CreateContactDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  @ApiProperty({ description: "Sender name" })
  name: string;

  @IsEmail()
  @ApiProperty({ description: "Sender email" })
  email: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Phone number", required: false })
  phone?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "Company name", required: false })
  company?: string;

  @IsString()
  @MinLength(5)
  @MaxLength(200)
  @ApiProperty({ description: "Message subject" })
  subject: string;

  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  @ApiProperty({ description: "Message content" })
  message: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: "reCAPTCHA token", required: false })
  recaptchaToken?: string;
}

export class UpdateContactDto {
  @IsOptional()
  @IsString()
  @ApiProperty({
    description: "Status: NEW, READ, ARCHIVED",
    required: false,
    enum: ContactStatus,
  })
  status?: ContactStatus;
}
