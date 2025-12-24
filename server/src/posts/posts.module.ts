import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { PostEntity } from './posts.model';
import { FilesUrlEntity } from '../filesUrl/filesUrl.model';
import { FilesUrlModule } from '../filesUrl/filesUrl.module';
import { UserEntity } from '../users/users.model';

@Module({
  imports: [
    TypeOrmModule.forFeature([PostEntity, FilesUrlEntity, UserEntity]),
    FilesUrlModule,
  ],
  controllers: [PostsController],
  providers: [PostsService],
  exports: [PostsService],
})
export class PostsModule {}
