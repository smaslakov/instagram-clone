import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Not, Repository } from 'typeorm';
import { PostEntity } from '../posts/posts.model';
import { FollowEntity } from '../follows/follows.model';
import { UserEntity } from '../users/users.model';
import { GetPostsSuggestionsDto } from './dto/getPostsSuggestionsDto';

@Injectable()
export class SuggestionsService {
  constructor(
    @InjectRepository(PostEntity)
    private readonly postRepository: Repository<PostEntity>,
    @InjectRepository(FollowEntity)
    private readonly followersRepository: Repository<FollowEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async getPostSuggestions(
    userId: string,
    page = 1,
    limit = 10,
  ): Promise<GetPostsSuggestionsDto[]> {
    const skip = (page - 1) * limit;

    let posts = await this.postRepository.find({
      where: { user: { followers: { follower: { id: userId } } } },
      relations: ['user', 'filesUrls'],
      take: limit,
      skip,
      order: { createdAt: 'DESC' },
    });

    if (!posts || posts.length === 0) {
      posts = await this.postRepository.find({
        relations: ['user', 'filesUrls'],
        take: limit,
        skip,
        order: { likesNumber: 'DESC' },
      });
    }

    return posts.map((post) => {
      const fileUrls = post.filesUrls?.map((file) => file.fileUrl) || [];
      return {
        userId: post.user?.id || '',
        postId: post.id,
        description: post.description || null,
        fileUrls,
        createdAt: post.createdAt.toISOString(),
        updatedAt: post.updatedAt.toISOString(),
        likesNumber: post.likesNumber,
        username: post.user?.username || '',
        profilePictureUrl: post.user?.profilePictureUrl || null,
      };
    });
  }

  async getUserSuggestions(userId: string, limit = 5) {
    const usersWhoFollowMe = await this.followersRepository
      .createQueryBuilder('follower')
      .innerJoinAndSelect('follower.follower', 'f')
      .where('follower.followed = :userId', { userId })
      .select('follower.follower')
      .getMany();

    if (!usersWhoFollowMe || usersWhoFollowMe.length === 0) {
      return this.userRepository.find({
        where: { id: Not(userId) },
        take: limit,
      });
    }

    const usersWhoFollowMeIds = usersWhoFollowMe.map((user) => user.follower);

    const usersIFollow = await this.followersRepository
      .createQueryBuilder('following')
      .where('following.followerId = :userId', { userId })
      .select('following.followedId')
      .getMany();

    const usersIFollowIds = usersIFollow.map((user) => user.followed);

    const suggestedUserIds = usersWhoFollowMeIds.filter(
      (id) => !usersIFollowIds.includes(id),
    );

    if (suggestedUserIds.length === 0) {
      return this.userRepository.find({
        where: {
          id: In(suggestedUserIds.filter((user) => user.id !== userId)),
        },
        take: limit,
      });
    }

    return this.userRepository.find({
      where: { id: In(suggestedUserIds) },
      take: limit,
    });
  }
}
