import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsModule } from '../posts/posts.module';
import { FollowsModule } from '../follows/follows.module';
import { SuggestionsController } from './suggestions.controller';
import { SuggestionsService } from './suggections.service';
import { PostEntity } from '../posts/posts.model';
import { FollowEntity } from '../follows/follows.model';
import { UserEntity } from '../users/users.model';

@Module({
  imports: [
    TypeOrmModule.forFeature([PostEntity, FollowEntity, UserEntity]),
    PostsModule,
    FollowsModule,
  ],
  controllers: [SuggestionsController],
  providers: [SuggestionsService],
})
export class SuggestionsModule {}
