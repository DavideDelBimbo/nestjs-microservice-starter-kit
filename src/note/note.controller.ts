import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteResponseDTO } from './dto/note-response.dto';

@Controller('notes')
export class NoteController {
  private notes: NoteResponseDTO[] = [];
  private nextId = 1;

  /**
   * GET /notes
   *
   * @return list of {@link NoteResponseDTO} of all retrieved notes.
   */
  @Get()
  getNotes(): NoteResponseDTO[] {
    return this.notes;
  }

  /**
   * GET /notes/{id}
   *
   * @param id unique identifier of note to be retrieved.
   * @return {@link NoteResponseDTO} if found a note by its unique identifier or
   *         HTTP 404 status if not found.
   */
  @Get(':id')
  getNote(@Param('id', ParseIntPipe) id: number): NoteResponseDTO {
    const retrivedNote = this.notes.find((note) => note.id === id);
    if (!retrivedNote) throw new NotFoundException(`Note with id ${id} not found`);

    return retrivedNote;
  }

  /**
   * POST /notes
   *
   * @param request {@link NoteRequestDTO} with details of note to be created.
   * @return {@link NoteResponseDTO} of created note (generated id)
   *         with HTTP 201 status.
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  createNote(@Body() request: NoteRequestDTO): NoteResponseDTO {
    const createdNote: NoteResponseDTO = { id: this.nextId++, ...request };
    this.notes.push(createdNote);

    return createdNote;
  }

  /**
   * PUT /notes/{id}
   *
   * @param id      unique identifier of note to be updated.
   * @param request {@link NoteRequestDTO} with details of note to be updated.
   * @return {@link NoteResponseDTO} of updated note or
   *         HTTP 404 status if not found.
   */
  @Put(':id')
  updateNote(@Param('id', ParseIntPipe) id: number, @Body() request: NoteRequestDTO): NoteResponseDTO {
    const retrivedNote = this.notes.find((note) => note.id === id);
    if (!retrivedNote) throw new NotFoundException(`Note with id ${id} not found`);
    retrivedNote.title = request.title;
    retrivedNote.content = request.content;

    return retrivedNote;
  }

  /**
   * DELETE /notes/{id}
   *
   * @param id unique identifier of note to be deleted.
   * @return HTTP 204 No Content status or
   *         HTTP 404 status if not found.
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteNote(@Param('id', ParseIntPipe) id: number): void {
    const note = this.notes.find((note) => note.id === id);
    if (!note) throw new NotFoundException(`Note with id ${id} not found`);

    const noteIndex = this.notes.indexOf(note);
    this.notes.splice(noteIndex, 1);
  }
}
