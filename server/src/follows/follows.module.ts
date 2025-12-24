import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FollowEntity } from './follows.model';
import { FollowsService } from './follows.service';
import { FollowsController } from './follows.controller';
import { UserEntity } from '../users/users.model';

@Module({
  imports: [TypeOrmModule.forFeature([FollowEntity, UserEntity])],
  providers: [FollowsService],
  controllers: [FollowsController],
})
export class FollowsModule {}
