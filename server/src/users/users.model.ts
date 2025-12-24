import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ReactionEntity } from '../reactions/reactions.model';
import { PostEntity } from '../posts/posts.model';
import { CommentEntity } from '../comments/comments.model';
import { FollowEntity } from '../follows/follows.model';

@Entity('Users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column({ nullable: true })
  bio?: string;

  @Column({
    nullable: true,
    name: 'profile_picture_url',
    default:
      'https://i.pinimg.com/736x/2c/47/d5/2c47d5dd5b532f83bb55c4cd6f5bd1ef.jpg',
  })
  profilePictureUrl?: string;

  @Column({ nullable: true })
  providerId?: string;

  @Column({ nullable: true })
  password?: string;

  @Column({ default: false, name: 'is_deleted' })
  isDeleted: boolean;

  @OneToMany(() => PostEntity, (post) => post.user)
  posts: PostEntity[];

  @OneToMany(() => CommentEntity, (comment) => comment.user)
  comments: CommentEntity[];

  @OneToMany(() => ReactionEntity, (reactions) => reactions.user)
  reactions: ReactionEntity[];

  @OneToMany(() => FollowEntity, (follower) => follower.followed)
  followers: FollowEntity[];

  @OneToMany(() => FollowEntity, (following) => following.follower)
  following: FollowEntity[];
}
