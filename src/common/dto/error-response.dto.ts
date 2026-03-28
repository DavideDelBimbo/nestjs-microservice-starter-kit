import { HttpStatus } from '@nestjs/common';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger/dist';

export class ErrorResponseDTO {
  @ApiProperty({ description: 'HTTP status code', example: 400 })
  status!: HttpStatus;

  @ApiProperty({ description: 'Error message', example: 'Validation failed' })
  message!: string;

  @ApiProperty({ description: 'Timestamp of error', example: '2026-03-17T10:00:00.000Z' })
  timestamp!: string;

  @ApiPropertyOptional({ description: 'Validation errors per field', example: { title: 'Title is mandatory' } })
  validationErrors?: string[];

  constructor(partial: Partial<ErrorResponseDTO>) {
    Object.assign(this, partial);
    this.timestamp = new Date().toISOString();
  }
}
