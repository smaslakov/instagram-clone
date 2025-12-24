import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PostEntity } from './posts.model';
import { CreatePostDto } from './dto/createPostDto';
import { UpdatePostDto } from './dto/updatePostDto';
import { FilesUrlEntity } from '../filesUrl/filesUrl.model';
import { GetPostDto } from './dto/getPostDto';
import { FilesUrlService } from '../filesUrl/filesUrl.service';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(PostEntity)
    private readonly postRepository: Repository<PostEntity>,
    @InjectRepository(FilesUrlEntity)
    private readonly filesUrlRepository: Repository<FilesUrlEntity>,
    private readonly filesUrlService: FilesUrlService,
  ) {}

  private async mapPostToDto(post: PostEntity): Promise<GetPostDto> {
    const postDto = new GetPostDto();
    postDto.postId = post.id;
    postDto.description = post.description;
    postDto.fileUrls = post.filesUrls?.map((file) => file.fileUrl) || [];
    postDto.createdAt = post.createdAt;
    postDto.updatedAt = post.updatedAt;
    postDto.likesNumber = post.likesNumber;
    postDto.userId = post.user?.id;
    postDto.username = post.user?.username;
    postDto.profilePictureUrl = post.user?.profilePictureUrl;

    return postDto;
  }

  async getById(postId: string): Promise<GetPostDto> {
    const post = await this.postRepository.findOne({
      where: { id: postId },
      relations: ['filesUrls', 'user'],
    });

    if (!post) {
      throw new NotFoundException(`Post with id ${postId} not found`);
    }

    return this.mapPostToDto(post);
  }

  async create(
    postData: CreatePostDto,
    userId: string,
    files: Express.Multer.File[],
  ) {
    if (!files || files.length === 0) {
      throw new Error('Files are required');
    }

    try {
      const post = await this.postRepository.save({
        description: postData.description,
        user: { id: userId },
      });

      const fileUrls: FilesUrlEntity[] = [];

      for (const file of files) {
        // eslint-disable-next-line no-await-in-loop
        const fileUrlEntity = await this.filesUrlService.createFileUrl(
          file,
          post,
        );
        fileUrls.push(fileUrlEntity);
      }
      console.log('fileUrls', fileUrls);
      const filesUpload = await this.filesUrlRepository.save(fileUrls);
      console.log('filesUpload', filesUpload);

      return post;
    } catch (error) {
      console.error('Error uploading files to MinIO:', error);
      throw new Error('Failed to upload files to MinIO');
    }
  }

  async update(
    id: string,
    postData: UpdatePostDto,
    files: Express.Multer.File[],
  ): Promise<GetPostDto> {
    const post = await this.postRepository.preload({
      id,
      ...postData,
    });

    if (!post) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }

    if (files && files.length > 0) {
      await this.filesUrlService.deleteFilesByPostId(id);

      const fileUrls: FilesUrlEntity[] = [];

      for (const file of files) {
        // eslint-disable-next-line no-await-in-loop
        const fileUrlEntity = await this.filesUrlService.createFileUrl(
          file,
          post,
        );
        fileUrls.push(fileUrlEntity);
      }

      await this.filesUrlRepository.save(fileUrls);
    }

    await this.postRepository.save(post);

    return this.mapPostToDto(post);
  }

  async delete(id: string) {
    const postExists = await this.postRepository.existsBy({ id });

    if (!postExists) {
      throw new NotFoundException(`Post with ID "${id}" not found`);
    }

    await this.postRepository.delete(id);
    await this.filesUrlService.deleteFilesByPostId(id);
  }

  async getByUserId(userId: string): Promise<GetPostDto[]> {
    const posts = await this.postRepository.find({
      where: { user: { id: userId } },
      relations: ['filesUrls', 'user'],
      order: { createdAt: 'DESC' },
    });

    if (!posts || posts.length === 0) {
      throw new NotFoundException(`No posts found for user with ID ${userId}`);
    }

    return Promise.all(posts.map((post) => this.mapPostToDto(post)));
  }
}
