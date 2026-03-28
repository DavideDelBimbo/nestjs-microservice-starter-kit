import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NoteNotFoundException } from '../common/exception/note-not-found.exception';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteResponseDTO } from './dto/note-response.dto';
import { NoteEntity } from './entity/note.entity';
import { NoteMapper } from './note.mapper';
import { NoteService } from './note.service';

describe('NoteService', () => {
  let service: NoteService;
  let repository: jest.Mocked<Repository<NoteEntity>>;
  let mapper: jest.Mocked<NoteMapper>;

  const ID = 1;
  const entity: NoteEntity = { id: ID, title: 'Test Title', content: 'Test Content' };
  const request: NoteRequestDTO = { title: 'Test Title', content: 'Test Content' };
  const response: NoteResponseDTO = { id: ID, title: 'Test Title', content: 'Test Content' };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NoteService,
        {
          provide: getRepositoryToken(NoteEntity),
          useValue: {
            find: jest.fn(),
            findOneBy: jest.fn(),
            save: jest.fn(),
            existsBy: jest.fn(),
            delete: jest.fn(),
          },
        },
        {
          provide: NoteMapper,
          useValue: {
            toResponse: jest.fn(),
            toEntity: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<NoteService>(NoteService);
    repository = module.get(getRepositoryToken(NoteEntity));
    mapper = module.get(NoteMapper);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getNotes', () => {
    it('should return mapped list of notes', async () => {
      repository.find.mockResolvedValue([entity]);
      mapper.toResponse.mockReturnValue(response);

      const result = await service.getNotes();

      expect(result).toEqual([response]);
      expect(repository.find).toHaveBeenCalledTimes(1);
      expect(mapper.toResponse).toHaveBeenCalledWith(entity);
    });
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getNote', () => {
    it('should return mapped note', async () => {
      repository.findOneBy.mockResolvedValue(entity);
      mapper.toResponse.mockReturnValue(response);

      const result = await service.getNote(ID);

      expect(result).toEqual(response);
      expect(repository.findOneBy).toHaveBeenCalledWith({ id: ID });
      expect(mapper.toResponse).toHaveBeenCalledWith(entity);
    });

    it('should throw NoteNotFoundException when note is not found', async () => {
      repository.findOneBy.mockResolvedValue(null);

      await expect(service.getNote(ID)).rejects.toThrow(NoteNotFoundException);
    });
  });

  describe('createNote', () => {
    it('should save and return mapped note', async () => {
      mapper.toEntity.mockReturnValue(entity);
      repository.save.mockResolvedValue(entity);
      mapper.toResponse.mockReturnValue(response);

      const result = await service.createNote(request);

      expect(result).toEqual(response);
      expect(mapper.toEntity).toHaveBeenCalledWith(request);
      expect(repository.save).toHaveBeenCalledWith(entity);
      expect(mapper.toResponse).toHaveBeenCalledWith(entity);
    });
  });

  describe('updateNote', () => {
    it('should update fields and return mapped note', async () => {
      repository.findOneBy.mockResolvedValue({ ...entity });
      repository.save.mockResolvedValue(entity);
      mapper.toResponse.mockReturnValue(response);

      const result = await service.updateNote(ID, request);

      expect(result).toEqual(response);
      expect(repository.findOneBy).toHaveBeenCalledWith({ id: ID });
      expect(repository.save).toHaveBeenCalled();
      expect(mapper.toResponse).toHaveBeenCalledWith(entity);
    });

    it('should throw NoteNotFoundException when note is not found', async () => {
      repository.findOneBy.mockResolvedValue(null);

      await expect(service.updateNote(ID, request)).rejects.toThrow(NoteNotFoundException);
    });
  });

  describe('deleteNote', () => {
    it('should delete when note exists', async () => {
      repository.existsBy.mockResolvedValue(true);

      await service.deleteNote(ID);

      expect(repository.existsBy).toHaveBeenCalledWith({ id: ID });
      expect(repository.delete).toHaveBeenCalledWith(ID);
    });

    it('should throw NoteNotFoundException when note does not exist', async () => {
      repository.existsBy.mockResolvedValue(false);

      await expect(service.deleteNote(ID)).rejects.toThrow(NoteNotFoundException);
      expect(repository.delete).not.toHaveBeenCalled();
    });
  });
});
