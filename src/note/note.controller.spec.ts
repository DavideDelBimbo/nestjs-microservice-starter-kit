import { Test, TestingModule } from '@nestjs/testing';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteResponseDTO } from './dto/note-response.dto';
import { NoteController } from './note.controller';
import { NoteService } from './note.service';

describe('NoteController', () => {
  let controller: NoteController;
  let service: jest.Mocked<NoteService>;

  const ID = 1;
  const expectedNote: NoteResponseDTO = { id: ID, title: 'Test Title', content: 'Test Content' };
  const request: NoteRequestDTO = { title: 'Test Title', content: 'Test Content' };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NoteController],
      providers: [
        {
          provide: NoteService,
          useValue: {
            getNotes: jest.fn(),
            getNote: jest.fn(),
            createNote: jest.fn(),
            updateNote: jest.fn(),
            deleteNote: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<NoteController>(NoteController);
    service = module.get(NoteService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getNotes', () => {
    it('should return 200 OK with list of notes', async () => {
      service.getNotes.mockResolvedValue([expectedNote]);

      const result = await controller.getNotes();

      expect(result).toEqual([expectedNote]);
      expect(service.getNotes).toHaveBeenCalledTimes(1);
    });
  });

  describe('getNote', () => {
    it('should return 200 OK with one note', async () => {
      service.getNote.mockResolvedValue(expectedNote);

      const result = await controller.getNote(ID);

      expect(result).toEqual(expectedNote);
      expect(service.getNote).toHaveBeenCalledWith(ID);
      expect(service.getNote).toHaveBeenCalledTimes(1);
    });
  });

  describe('createNote', () => {
    it('should return 201 CREATED with created note', async () => {
      service.createNote.mockResolvedValue(expectedNote);

      const result = await controller.createNote(request);

      expect(result).toEqual(expectedNote);
      expect(service.createNote).toHaveBeenCalledWith(request);
      expect(service.createNote).toHaveBeenCalledTimes(1);
    });
  });

  describe('updateNote', () => {
    it('should return 200 OK with updated note', async () => {
      service.updateNote.mockResolvedValue(expectedNote);

      const result = await controller.updateNote(ID, request);

      expect(result).toEqual(expectedNote);
      expect(service.updateNote).toHaveBeenCalledWith(ID, request);
      expect(service.updateNote).toHaveBeenCalledTimes(1);
    });
  });

  describe('deleteNote', () => {
    it('should return 204 NO CONTENT', async () => {
      service.deleteNote.mockResolvedValue(undefined);

      const result = await controller.deleteNote(ID);

      expect(result).toBeUndefined();
      expect(service.deleteNote).toHaveBeenCalledWith(ID);
      expect(service.deleteNote).toHaveBeenCalledTimes(1);
    });
  });
});
