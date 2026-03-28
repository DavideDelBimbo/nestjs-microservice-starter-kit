import { IsDefined, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class NoteRequestDTO {
  @IsString()
  @IsNotEmpty({ message: 'Title is mandatory' })
  @MaxLength(255, { message: 'Title cannot exceed 255 characters' })
  title!: string;

  @IsString()
  @IsDefined({ message: 'Content must be provided' })
  @MaxLength(2000, { message: 'Content cannot exceed 2000 characters' })
  content!: string;
}
