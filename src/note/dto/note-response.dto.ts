import { ApiProperty } from '@nestjs/swagger/dist';

export class NoteResponseDTO {
  @ApiProperty({ description: 'Unique identifier of note', example: 1 })
  id!: number;

  @ApiProperty({ description: 'Title of note', example: 'Note title' })
  title!: string;

  @ApiProperty({ description: 'Content of note', example: 'Note content' })
  content!: string;
}
