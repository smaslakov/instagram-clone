import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from '../users/users.model';
import { PostEntity } from '../posts/posts.model';
import { CommentEntity } from '../comments/comments.model';
import { ReactionsType } from '../enums/reactionsTypeEnum';

@Entity('Reactions')
export class ReactionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column('enum', {
    name: 'reaction_type',
    enum: ReactionsType,
    enumName: 'reaction_type_enum',
  })
  reactionType: ReactionsType;

  @ManyToOne(() => UserEntity, (user) => user.reactions, {
    onDelete: 'CASCADE',
  })
  user: UserEntity;

  @ManyToOne(() => PostEntity, (post) => post.reactions, {
    onDelete: 'CASCADE',
  })
  post: PostEntity;

  @ManyToOne(() => CommentEntity, (comment) => comment.reactions, {
    onDelete: 'CASCADE',
  })
  comment: CommentEntity;
}
