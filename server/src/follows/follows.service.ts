import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FollowEntity } from './follows.model';
import { UserEntity } from '../users/users.model';

@Injectable()
export class FollowsService {
  constructor(
    @InjectRepository(FollowEntity)
    private readonly followersRepository: Repository<FollowEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async addFollow(followerId: string, followedId: string) {
    const follower = await this.userRepository.findOneBy({ id: followerId });
    const followed = await this.userRepository.findOneBy({ id: followedId });

    if (!follower || !followed) {
      throw new NotFoundException('User not found');
    }

    const existingFollow = await this.followersRepository.findOne({
      where: { follower: { id: followerId }, followed: { id: followedId } },
    });

    if (existingFollow) {
      throw new BadRequestException('Already following this user');
    }

    const follow = this.followersRepository.create({
      follower: { id: followerId },
      followed: { id: followedId },
    });

    await this.followersRepository.save(follow);
    return { message: 'You are now following this user' };
  }

  async removeFollow(followerId: string, followedId: string) {
    const follow = await this.followersRepository.findOne({
      where: { follower: { id: followerId }, followed: { id: followedId } },
    });

    if (!follow) {
      throw new BadRequestException('You are not following this user');
    }

    await this.followersRepository.delete(follow.id);
    return { message: 'You have unfollowed this user' };
  }

  async getFollowers(userId: string) {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const followers = await this.followersRepository.find({
      where: { followed: { id: userId } },
      relations: ['follower'],
    });

    return followers.map((follow) => follow.follower);
  }

  async getFollowing(userId: string) {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const following = await this.followersRepository.find({
      where: { follower: { id: userId } },
      relations: ['followed'],
    });

    return following.map((follow) => follow.followed);
  }

  async getMutualFollowers(
    userId: string,
    otherUserId: string,
  ): Promise<{ count: number }> {
    const user = await this.userRepository.findOneBy({ id: userId });
    const otherUser = await this.userRepository.findOneBy({ id: otherUserId });

    if (!user || !otherUser) {
      throw new NotFoundException('One or both users not found');
    }

    const currentUserFollowers = await this.followersRepository.find({
      where: { followed: { id: userId } },
      relations: ['follower'],
    });

    const otherUserFollowers = await this.followersRepository.find({
      where: { followed: { id: otherUserId } },
      relations: ['follower'],
    });

    const currentUserFollowerIds = currentUserFollowers.map(
      (follow) => follow.follower.id,
    );
    const otherUserFollowerIds = otherUserFollowers.map(
      (follow) => follow.follower.id,
    );

    const mutualFollowerIds = currentUserFollowerIds.filter((id) =>
      otherUserFollowerIds.includes(id),
    );

    return { count: mutualFollowerIds.length };
  }
}
