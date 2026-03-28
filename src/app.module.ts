import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthModule } from './health/health.module';
import { NoteModule } from './note/note.module';

const createPostgresConfiguration = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('DB_HOST', 'localhost'),
  port: configService.get<number>('DB_PORT', 5432),
  database: configService.get<string>('DB_NAME', 'proddb'),
  username: configService.get<string>('DB_USERNAME'),
  password: configService.get<string>('DB_PASSWORD'),
  autoLoadEntities: true,
  synchronize: false,
  logging: configService.get<string>('DB_DEBUG', 'false') === 'true',
});

const createSqliteConfiguration = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'sqlite',
  database: ':memory:',
  autoLoadEntities: true,
  synchronize: true,
  logging: configService.get<string>('DB_DEBUG', 'false') === 'true',
});

const createDatabaseConfiguration = (configService: ConfigService): TypeOrmModuleOptions => {
  // Define environment.
  const dbType = configService.get<'postgres' | 'sqlite'>('DB_TYPE', 'sqlite');

  // Return appropriate database configuration.
  if (dbType === 'postgres') return createPostgresConfiguration(configService);
  return createSqliteConfiguration(configService);
};

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    ConfigModule.forRoot({ isGlobal: true, expandVariables: true, envFilePath: [`.env`, `config/.env.${process.env.NODE_ENV}`] }),
    TypeOrmModule.forRootAsync({ inject: [ConfigService], useFactory: createDatabaseConfiguration }),
    NoteModule,
    HealthModule,
  ],
})
export class AppModule {}
