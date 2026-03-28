import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NoteNotFoundException } from '../common/exception/note-not-found.exception';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteResponseDTO } from './dto/note-response.dto';
import { NoteEntity } from './entity/note.entity';
import { NoteMapper } from './note.mapper';

@Injectable()
export class NoteService {
  constructor(
    @InjectRepository(NoteEntity) private readonly repository: Repository<NoteEntity>,
    private readonly mapper: NoteMapper,
  ) {}

  /**
   * Retrieve all saved notes.
   *
   * @return corresponding list of {@link NoteResponseDTO} of all retrieved notes.
   */
  async getNotes(): Promise<NoteResponseDTO[]> {
    const retrievedNotes = await this.repository.find();
    return retrievedNotes.map((retrivedNote) => this.mapper.toResponse(retrivedNote)!);
  }

  /**
   * Retrieve a specific saved note.
   *
   * @param id unique identifier of note to be retrieved.
   * @return corresponding {@link NoteResponseDTO} of retrived note.
   * @throws NoteNotFoundException if no note exists with specified id.
   */
  async getNote(id: number): Promise<NoteResponseDTO> {
    const retrivedNote = await this.repository.findOneBy({ id });
    if (!retrivedNote) throw new NoteNotFoundException(id);

    return this.mapper.toResponse(retrivedNote)!;
  }

  /**
   * Create and save a new note.
   *
   * @param request {@link NoteRequestDTO} with details of note to be created.
   * @return corresponding {@link NoteResponseDTO} of created (generated id).
   */
  async createNote(request: NoteRequestDTO): Promise<NoteResponseDTO> {
    const noteEntity = this.mapper.toEntity(request);
    const createdNote = await this.repository.save(noteEntity!);

    return this.mapper.toResponse(createdNote)!;
  }

  /**
   * Update an existing note.
   *
   * @param id      unique identifier of note to be updated.
   * @param request {@link NoteRequestDTO} with details of note to be updated.
   * @return corresponding {@link NoteResponseDTO} of updated note.
   * @throws NoteNotFoundException if no note exists with specified id.
   */
  async updateNote(id: number, request: NoteRequestDTO): Promise<NoteResponseDTO> {
    const retrivedNote = await this.repository.findOneBy({ id });
    if (!retrivedNote) throw new NoteNotFoundException(id);
    retrivedNote.title = request.title;
    retrivedNote.content = request.content;

    const updatedNote = await this.repository.save(retrivedNote);
    return this.mapper.toResponse(updatedNote)!;
  }

  /**
   * Deletes an existing note.
   *
   * @param id unique identifier of note to be deleted.
   * @throws NoteNotFoundException if no note exists with specified id.
   */
  async deleteNote(id: number): Promise<void> {
    const retrivedNote = await this.repository.existsBy({ id });
    if (!retrivedNote) throw new NoteNotFoundException(id);

    await this.repository.delete(id);
  }
}
