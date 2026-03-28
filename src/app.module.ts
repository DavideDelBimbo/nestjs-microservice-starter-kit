import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NoteEntity } from './note/entity/note.entity';
import { NoteModule } from './note/note.module';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    ConfigModule.forRoot({ isGlobal: true, expandVariables: true, envFilePath: [`.env`, `config/.env.${process.env.NODE_ENV}`] }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'sqlite',
        database: ':memory:',
        entities: [NoteEntity],
        synchronize: true,
        logging: true,
      }),
    }),
    NoteModule,
  ],
})
export class AppModule {}
