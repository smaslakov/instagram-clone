import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { PostEntity } from '../posts/posts.model';
import { UserEntity } from '../users/users.model';
import { ReactionEntity } from '../reactions/reactions.model';
import { CommentMediaType } from '../enums/commentMediaTypeEnum';

@Entity('Comments')
export class CommentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ nullable: true })
  content: string;

  @Column('enum', {
    name: 'media_type',
    enum: CommentMediaType,
    enumName: 'comment_media_type_enum',
    nullable: true,
  })
  mediaType: CommentMediaType;

  @Column({ name: 'media_url', nullable: true })
  mediaUrl: string;

  @Column({ default: false, name: 'has_reaction' })
  hasReaction: boolean;

  @ManyToOne(() => PostEntity, (post) => post.comments, {
    onDelete: 'CASCADE',
  })
  post: PostEntity;

  @ManyToOne(() => UserEntity, (user) => user.comments, {
    onDelete: 'CASCADE',
  })
  user: UserEntity;

  @OneToMany(() => ReactionEntity, (reaction) => reaction.comment)
  reactions: ReactionEntity[];
}
