import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Server } from 'http';
import request from 'supertest';
import { Repository } from 'typeorm';
import { NoteRequestDTO } from '../src/note/dto/note-request.dto';
import { NoteResponseDTO } from '../src/note/dto/note-response.dto';
import { NoteEntity } from '../src/note/entity/note.entity';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let repository: Repository<NoteEntity>;
  let httpServer: Server;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
    await app.init();

    httpServer = app.getHttpServer() as Server;
    repository = moduleFixture.get<Repository<NoteEntity>>(getRepositoryToken(NoteEntity));
  });

  beforeEach(async () => {
    await repository.clear();
  });

  afterAll(async () => {
    await app.close();
  });

  it('Application context loads successfully', () => {
    expect(app).toBeDefined();
  });

  it('/ (GET) -> 200 OK with greetings', () => {
    return request(app.getHttpServer()).get('/').expect(200).expect('Hello World!');
  });

  it('GET /notes -> 200 OK with empty list', async () => {
    await request(httpServer).get('/notes').expect(200).expect('Content-Type', /json/).expect([]);
  });

  it('GET /notes -> 200 OK with list of notes', async () => {
    await saveNote('Test Title 1', 'Test Content 1');
    await saveNote('Test Title 2', 'Test Content 2');

    const response = await request(httpServer).get('/notes').expect(200);
    const body = response.body as NoteResponseDTO[];

    expect(body).toHaveLength(2);
    expect(body[0].id).toBeDefined();
    expect(body[0].title).toBe('Test Title 1');
    expect(body[0].content).toBe('Test Content 1');
    expect(body[1].id).toBeDefined();
    expect(body[1].title).toBe('Test Title 2');
    expect(body[1].content).toBe('Test Content 2');
  });

  it('GET /notes/:id -> 200 OK with note', async () => {
    const note = await saveNote('Test Title', 'Test Content');

    const response = await request(httpServer).get(`/notes/${note.id}`).expect(200);
    const body = response.body as NoteResponseDTO;

    expect(body.id).toBe(note.id);
    expect(body.title).toBe('Test Title');
    expect(body.content).toBe('Test Content');
  });

  it('GET /notes/:id -> 404 NOT FOUND when note does not exist', async () => {
    await request(httpServer).get('/notes/1').expect(404);
  });

  it('POST /notes -> 201 CREATED with created note', async () => {
    const requestBody: NoteRequestDTO = { title: 'New Test Title', content: 'New Test Content' };

    const response = await request(httpServer).post('/notes').send(requestBody).expect(201);
    const body = response.body as NoteResponseDTO;

    expect(body.id).toBeDefined();
    expect(body.title).toBe('New Test Title');
    expect(body.content).toBe('New Test Content');
  });

  it('POST /notes -> 400 BAD REQUEST when title is blank', async () => {
    const requestBody: NoteRequestDTO = { title: '', content: 'Test Content' };

    await request(httpServer).post('/notes').send(requestBody).expect(400);
  });

  it('PUT /notes/:id -> 200 OK with updated note', async () => {
    const note = await saveNote('Old Title', 'Old Content');
    const requestBody: NoteRequestDTO = { title: 'Updated Title', content: 'Updated Content' };

    const response = await request(httpServer).put(`/notes/${note.id}`).send(requestBody).expect(200);
    const body = response.body as NoteResponseDTO;

    expect(body.id).toBe(note.id);
    expect(body.title).toBe('Updated Title');
    expect(body.content).toBe('Updated Content');
  });

  it('PUT /notes/:id -> 404 NOT FOUND when note does not exist', async () => {
    const requestBody: NoteRequestDTO = { title: 'Updated Title', content: 'Updated Content' };

    await request(httpServer).put('/notes/1').send(requestBody).expect(404);
  });

  it('PUT /notes/:id -> 400 BAD REQUEST when body is invalid', async () => {
    const note = await saveNote('Old Title', 'Old Content');
    const requestBody: NoteRequestDTO = { title: '', content: 'Updated Content' };

    await request(httpServer).put(`/notes/${note.id}`).send(requestBody).expect(400);
  });

  it('DELETE /notes/:id -> 204 NO CONTENT', async () => {
    const note = await saveNote('Test Title', 'Test Content');

    await request(httpServer).delete(`/notes/${note.id}`).expect(204);
  });

  it('DELETE /notes/:id -> 404 NOT FOUND when note does not exist', async () => {
    await request(httpServer).delete('/notes/1').expect(404);
  });

  async function saveNote(title: string, content: string): Promise<NoteEntity> {
    const note = repository.create({ title, content });
    return repository.save(note);
  }
});
