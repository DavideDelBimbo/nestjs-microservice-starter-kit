import { Test, TestingModule } from '@nestjs/testing';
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
});
