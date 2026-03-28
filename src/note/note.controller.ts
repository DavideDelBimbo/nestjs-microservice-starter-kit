import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger/dist';
import { ErrorResponseDTO } from '../common/dto/error-response.dto';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteResponseDTO } from './dto/note-response.dto';
import { NoteService } from './note.service';

@Controller('notes')
@ApiTags('Notes')
export class NoteController {
  constructor(private readonly service: NoteService) {}

  /**
   * GET /notes
   *
   * @return list of {@link NoteResponseDTO} of all retrieved notes.
   */
  @Get()
  @ApiOperation({ summary: 'Retrieve all notes', description: 'Returns list of all saved notes.' })
  @ApiResponse({ status: 200, description: 'List of notes successfully retrieved.', type: [NoteResponseDTO] })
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
  @ApiOperation({ summary: 'Retrieve a note by id', description: 'Returns note corresponding to specified id.' })
  @ApiParam({ name: 'id', description: 'Id of note to be retrieved.', required: true })
  @ApiResponse({ status: 200, description: 'Note successfully retrieved.', type: NoteResponseDTO })
  @ApiResponse({ status: 404, description: 'Note not found.', type: ErrorResponseDTO })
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
  @ApiOperation({ summary: 'Create a new note', description: 'Creates new note with provided details.' })
  @ApiBody({ description: 'DTO with created note data.', required: true, type: NoteRequestDTO })
  @ApiResponse({ status: 201, description: 'Note successfully created.', type: NoteResponseDTO })
  @ApiResponse({ status: 400, description: 'Request validation error.', type: ErrorResponseDTO })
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
  @ApiOperation({ summary: 'Update an existing note', description: 'Updates note corresponding to specified id with provided details.' })
  @ApiParam({ name: 'id', description: 'Id of note to be updated.', required: true })
  @ApiBody({ description: 'DTO with updated note data.', required: true, type: NoteRequestDTO })
  @ApiResponse({ status: 200, description: 'Note successfully updated.', type: NoteResponseDTO })
  @ApiResponse({ status: 400, description: 'Request validation error.', type: ErrorResponseDTO })
  @ApiResponse({ status: 404, description: 'Note not found.', type: ErrorResponseDTO })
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
  @ApiOperation({ operationId: '05-deleteNoteById', summary: 'Delete a note', description: 'Deletes note corresponding to specified id.' })
  @ApiParam({ name: 'id', description: 'Id of note to be deleted.' })
  @ApiResponse({ status: 204, description: 'Note successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Note not found.', type: ErrorResponseDTO })
  async deleteNote(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.deleteNote(id);
  }
}
