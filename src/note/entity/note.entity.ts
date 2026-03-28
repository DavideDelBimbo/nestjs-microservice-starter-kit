import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('notes')
export class NoteEntity {
  @PrimaryGeneratedColumn({ name: 'id' })
  id!: number;

  @Column({ type: 'varchar', name: 'title', nullable: false, length: 255 })
  title!: string;

  @Column({ type: 'text', name: 'content', nullable: false })
  content!: string;
}
