import { Test, TestingModule } from '@nestjs/testing';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { SuggestionsService } from '../suggections.service';
import { PostEntity } from '../../posts/posts.model';
import { FollowEntity } from '../../follows/follows.model';
import { UserEntity } from '../../users/users.model';
import { FileType } from '../../enums/postMediaTypeEnum';

describe('SuggestionsService', () => {
  let service: SuggestionsService;
  let postRepository: Repository<PostEntity>;
  let followersRepository: Repository<FollowEntity>;
  let userRepository: Repository<UserEntity>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SuggestionsService,
        {
          provide: getRepositoryToken(PostEntity),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(FollowEntity),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(UserEntity),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<SuggestionsService>(SuggestionsService);
    postRepository = module.get<Repository<PostEntity>>(
      getRepositoryToken(PostEntity),
    );
    followersRepository = module.get<Repository<FollowEntity>>(
      getRepositoryToken(FollowEntity),
    );
    userRepository = module.get<Repository<UserEntity>>(
      getRepositoryToken(UserEntity),
    );
  });

  describe('getPostSuggestions', () => {
    it('should return posts from users followed by the given userId', async () => {
      const mockUser: Partial<UserEntity> = {
        id: 'user1',
        username: 'user1',
        profilePictureUrl: 'url1',
        email: 'user1@example.com',
        isDeleted: false,
        posts: [],
        comments: [],
        reactions: [],
        followers: [],
        following: [],
      };

      const mockPosts = [
        {
          id: 'post1',
          description: 'Post 1',
          createdAt: new Date(),
          updatedAt: new Date(),
          likesNumber: 10,
          user: mockUser as UserEntity,
          comments: [],
          reactions: [],
          filesUrls: [
            {
              id: 'file1',
              fileUrl: 'file1.jpg',
              fileType: FileType.IMAGE,
              post: null,
            },
          ],
        },
      ];

      jest.spyOn(postRepository, 'find').mockResolvedValue(mockPosts);

      const result = await service.getPostSuggestions('user1', 1, 10);

      expect(result).toHaveLength(1);
      expect(result[0].postId).toBe('post1');
      expect(result[0].username).toBe('user1');
      expect(result[0].fileUrls).toEqual(['file1.jpg']);
    });

    it('should return popular posts if no followed posts are found', async () => {
      const mockUser: Partial<UserEntity> = {
        id: 'user2',
        username: 'user2',
        profilePictureUrl: 'url2',
        email: 'user2@example.com',
        isDeleted: false,
        posts: [],
        comments: [],
        reactions: [],
        followers: [],
        following: [],
      };

      jest
        .spyOn(postRepository, 'find')
        .mockResolvedValueOnce([]) // No posts from followed users
        .mockResolvedValueOnce([
          {
            id: 'post2',
            description: 'Post 2',
            createdAt: new Date(),
            updatedAt: new Date(),
            likesNumber: 50,
            user: mockUser as UserEntity,
            comments: [],
            reactions: [],
            filesUrls: [
              {
                id: 'file2',
                fileUrl: 'file2.jpg',
                fileType: FileType.IMAGE,
                post: null,
              },
            ],
          },
        ]);

      const result = await service.getPostSuggestions('user1', 1, 10);

      expect(result).toHaveLength(1);
      expect(result[0].postId).toBe('post2');
      expect(result[0].likesNumber).toBe(50);
    });
  });

  describe('getUserSuggestions', () => {
    it('should return users who follow me but I do not follow', async () => {
      const mockUsersWhoFollowMe = [
        { follower: { id: 'user2' } },
        { follower: { id: 'user3' } },
      ];
      const mockUsersIFollow = [{ followedId: 'user3' }];

      // First query builder mock for usersWhoFollowMe
      const firstQueryBuilderMock = {
        innerJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue(mockUsersWhoFollowMe),
      };

      // Second query builder mock for usersIFollow
      const secondQueryBuilderMock = {
        where: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue(mockUsersIFollow),
      };

      const createQueryBuilderSpy = jest
        .spyOn(followersRepository, 'createQueryBuilder')
        .mockReturnValueOnce(firstQueryBuilderMock as any)
        .mockReturnValueOnce(secondQueryBuilderMock as any);

      const mockSuggestedUsers = [
        {
          id: 'user2',
          username: 'user2',
          profilePictureUrl: 'url2',
          email: 'user2@example.com',
          isDeleted: false,
          posts: [],
          comments: [],
          reactions: [],
          followers: [],
          following: [],
        },
      ];

      jest.spyOn(userRepository, 'find').mockResolvedValue(mockSuggestedUsers);

      const result = await service.getUserSuggestions('user1', 5);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('user2');

      // Verify first query builder call
      expect(createQueryBuilderSpy).toHaveBeenNthCalledWith(1, 'follower');
      expect(firstQueryBuilderMock.innerJoinAndSelect).toHaveBeenCalledWith('follower.follower', 'f');
      expect(firstQueryBuilderMock.where).toHaveBeenCalledWith('follower.followed = :userId', { userId: 'user1' });
      expect(firstQueryBuilderMock.select).toHaveBeenCalledWith('follower.follower');

      // Verify second query builder call
      expect(createQueryBuilderSpy).toHaveBeenNthCalledWith(2, 'following');
      expect(secondQueryBuilderMock.where).toHaveBeenCalledWith('following.followerId = :userId', { userId: 'user1' });
      expect(secondQueryBuilderMock.select).toHaveBeenCalledWith('following.followedId');
    });

    it('should return random users if no suggestions are found', async () => {
      // Mock for usersWhoFollowMe query that returns empty array
      const queryBuilderMock = {
        innerJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([]),
      };

      jest.spyOn(followersRepository, 'createQueryBuilder')
        .mockReturnValue(queryBuilderMock as any);

      const mockRandomUsers = [
        {
          id: 'user4',
          username: 'user4',
          profilePictureUrl: 'url4',
          email: 'user4@example.com',
          isDeleted: false,
          posts: [],
          comments: [],
          reactions: [],
          followers: [],
          following: [],
        },
      ];

      jest.spyOn(userRepository, 'find').mockResolvedValue(mockRandomUsers);

      const result = await service.getUserSuggestions('user1', 5);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('user4');

      // Verify query builder call
      expect(queryBuilderMock.innerJoinAndSelect).toHaveBeenCalledWith('follower.follower', 'f');
      expect(queryBuilderMock.where).toHaveBeenCalledWith('follower.followed = :userId', { userId: 'user1' });
      expect(queryBuilderMock.select).toHaveBeenCalledWith('follower.follower');
    });
  });
});
