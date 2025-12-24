import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from '../users/users.model';
import { CommentEntity } from '../comments/comments.model';
import { ReactionEntity } from '../reactions/reactions.model';
import { FilesUrlEntity } from '../filesUrl/filesUrl.model';

@Entity('Posts')
export class PostEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  description: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'likes_number', default: 0 })
  likesNumber: number;

  @ManyToOne(() => UserEntity, (user) => user.posts, { onDelete: 'CASCADE' })
  user: UserEntity;

  @OneToMany(() => CommentEntity, (comment) => comment.post)
  comments: CommentEntity[];

  @OneToMany(() => ReactionEntity, (reactions) => reactions.post)
  reactions: ReactionEntity[];

  @OneToMany(() => FilesUrlEntity, (fileUrl) => fileUrl.post)
  filesUrls: FilesUrlEntity[];
}
