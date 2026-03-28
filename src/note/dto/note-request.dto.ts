import { ApiProperty } from '@nestjs/swagger/dist';
import { IsDefined, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class NoteRequestDTO {
  @ApiProperty({ description: 'Title of note', example: 'Note title', maxLength: 255 })
  @IsString()
  @IsNotEmpty({ message: 'Title is mandatory' })
  @MaxLength(255, { message: 'Title cannot exceed 255 characters' })
  title!: string;

  @ApiProperty({ description: 'Content of note', example: 'Note content', maxLength: 2000 })
  @IsString()
  @IsDefined({ message: 'Content must be provided' })
  @MaxLength(2000, { message: 'Content cannot exceed 2000 characters' })
  content!: string;
}
