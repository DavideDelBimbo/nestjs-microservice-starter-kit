import { Test, TestingModule } from '@nestjs/testing';
import { NoteRequestDTO } from './dto/note-request.dto';
import { NoteEntity } from './entity/note.entity';
import { NoteMapper } from './note.mapper';

describe('NoteMapper', () => {
  let mapper: NoteMapper;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NoteMapper],
    }).compile();

    mapper = module.get<NoteMapper>(NoteMapper);
  });

  it('should be defined', () => {
    expect(mapper).toBeDefined();
  });

  describe('toResponse', () => {
    it('should map entity to response DTO', () => {
      const entity: NoteEntity = { id: 1, title: 'Test Title', content: 'Test Content' };

      const result = mapper.toResponse(entity);

      expect(result).not.toBeNull();
      expect(result?.id).toBe(1);
      expect(result?.title).toBe('Test Title');
      expect(result?.content).toBe('Test Content');
    });

    it('should return null when entity is null', () => {
      const result = mapper.toResponse(null);

      expect(result).toBeNull();
    });
  });

  describe('toEntity', () => {
    it('should map request DTO to entity', () => {
      const request: NoteRequestDTO = { title: 'Test Title', content: 'Test Content' };

      const result = mapper.toEntity(request);

      expect(result).not.toBeNull();
      expect(result?.title).toBe('Test Title');
      expect(result?.content).toBe('Test Content');
    });

    it('should return null when request DTO is null', () => {
      const result = mapper.toEntity(null);

      expect(result).toBeNull();
    });
  });
});
