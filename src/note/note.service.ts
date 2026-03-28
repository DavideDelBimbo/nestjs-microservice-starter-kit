import { Injectable, NotFoundException } from '@nestjs/common';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteResponseDTO } from './dto/note-response.dto';

@Injectable()
export class NoteService {
  private notes: NoteResponseDTO[] = [];
  private nextId = 1;

  /**
   * Retrieve all saved notes.
   *
   * @return corresponding list of {@link NoteResponseDTO} of all retrieved notes.
   */
  getNotes(): NoteResponseDTO[] {
    return this.notes;
  }

  /**
   * Retrieve a specific saved note.
   *
   * @param id unique identifier of note to be retrieved.
   * @return corresponding {@link NoteResponseDTO} of retrived note.
   * @throws NotFoundException if no note exists with specified id.
   */
  getNote(id: number): NoteResponseDTO {
    const retrivedNote = this.notes.find((note) => note.id === id);
    if (!retrivedNote) throw new NotFoundException(`Note with id ${id} not found`);

    return retrivedNote;
  }

  /**
   * Create and save a new note.
   *
   * @param request {@link NoteRequestDTO} with details of note to be created.
   * @return corresponding {@link NoteResponseDTO} of created (generated id).
   */
  createNote(request: NoteRequestDTO): NoteResponseDTO {
    const createdNote: NoteResponseDTO = { id: this.nextId++, ...request };
    this.notes.push(createdNote);

    return createdNote;
  }

  /**
   * Update an existing note.
   *
   * @param id      unique identifier of note to be updated.
   * @param request {@link NoteRequestDTO} with details of note to be updated.
   * @return corresponding {@link NoteResponseDTO} of updated note.
   * @throws NotFoundException if no note exists with specified id.
   */
  updateNote(id: number, request: NoteRequestDTO): NoteResponseDTO {
    const retrivedNote = this.notes.find((note) => note.id === id);
    if (!retrivedNote) throw new NotFoundException(`Note with id ${id} not found`);
    retrivedNote.title = request.title;
    retrivedNote.content = request.content;

    return retrivedNote;
  }

  /**
   * Deletes an existing note.
   *
   * @param id unique identifier of note to be deleted.
   * @throws NotFoundException if no note exists with specified id.
   */
  deleteNote(id: number): void {
    const note = this.notes.find((note) => note.id === id);
    if (!note) throw new NotFoundException(`Note with id ${id} not found`);

    const noteIndex = this.notes.indexOf(note);
    this.notes.splice(noteIndex, 1);
  }
}
