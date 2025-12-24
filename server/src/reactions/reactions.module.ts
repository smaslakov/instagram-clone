import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReactionsService } from './reactions.service';
import ReactionsController from './reactions.controller';
import { ReactionEntity } from './reactions.model';
import { CommentsModule } from '../comments/comments.module';
import { PostsModule } from '../posts/posts.module';
import { PostEntity } from '../posts/posts.model';
import { CommentEntity } from '../comments/comments.model';

@Module({
  imports: [
    TypeOrmModule.forFeature([ReactionEntity, PostEntity, CommentEntity]),
    PostsModule,
    CommentsModule,
  ],
  controllers: [ReactionsController],
  providers: [ReactionsService],
})
export default class ReactionsModule {}
