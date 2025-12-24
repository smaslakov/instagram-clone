import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PostEntity } from '../posts/posts.model';
import { FileType } from '../enums/postMediaTypeEnum';

@Entity('FilesUrl')
export class FilesUrlEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'file_url' })
  fileUrl: string;

  @Column('enum', {
    name: 'file_type',
    enum: FileType,
    enumName: 'file_type_enum',
  })
  fileType: FileType;

  @ManyToOne(() => PostEntity, (post) => post.filesUrls, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'post_id' })
  post: PostEntity;
}
