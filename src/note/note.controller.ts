import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteResponseDTO } from './dto/note-response.dto';
import { NoteService } from './note.service';

@Controller('notes')
export class NoteController {
  constructor(private readonly service: NoteService) {}

  /**
   * GET /notes
   *
   * @return list of {@link NoteResponseDTO} of all retrieved notes.
   */
  @Get()
  async getNotes(): Promise<NoteResponseDTO[]> {
    return this.service.getNotes();
  }

  /**
   * GET /notes/{id}
   *
   * @param id unique identifier of note to be retrieved.
   * @return {@link NoteResponseDTO} if found a note by its unique identifier or
   *         HTTP 404 status if not found.
   */
  @Get(':id')
  async getNote(@Param('id', ParseIntPipe) id: number): Promise<NoteResponseDTO> {
    return this.service.getNote(id);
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
  async createNote(@Body() request: NoteRequestDTO): Promise<NoteResponseDTO> {
    return this.service.createNote(request);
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
  async updateNote(@Param('id', ParseIntPipe) id: number, @Body() request: NoteRequestDTO): Promise<NoteResponseDTO> {
    return this.service.updateNote(id, request);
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
  async deleteNote(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.deleteNote(id);
  }
}
