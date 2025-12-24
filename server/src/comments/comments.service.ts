import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CommentEntity } from './comments.model';
import { CreateCommentDto } from './dto/createCommentDto';
import { UpdateCommentDto } from './dto/updateCommentDto';
import { GetCommentDto } from './dto/getCommentDto';

@Injectable()
export default class CommentsService {
  constructor(
    @InjectRepository(CommentEntity)
    private readonly commentRepository: Repository<CommentEntity>,
  ) {}

  async getById(id: string): Promise<GetCommentDto> {
    const comment = await this.commentRepository.findOne({
      where: { id },
      relations: ['user', 'post'],
    });

    if (!comment) {
      throw new NotFoundException(`Comment with id ${id} not found`);
    }

    return new GetCommentDto(comment);
  }

  async update(
    userId: string,
    id: string,
    commentData: UpdateCommentDto,
  ): Promise<GetCommentDto> {
    const existingComment = await this.commentRepository.preload({
      id,
      ...commentData,
      user: { id: userId },
    });

    if (!existingComment) {
      throw new NotFoundException(`Comment with id ${id} not found`);
    }

    const updatedComment = await this.commentRepository.save(existingComment);

    return new GetCommentDto(updatedComment);
  }

  async delete(id: string): Promise<void> {
    const commentExists = await this.commentRepository.existsBy({ id });

    if (!commentExists) {
      throw new NotFoundException(`Comment with ID "${id}" not found`);
    }

    await this.commentRepository.delete(id);
  }

  async getByPostId(postId: string): Promise<GetCommentDto[]> {
    const comments = await this.commentRepository.find({
      where: { post: { id: postId } },
      relations: ['user'],
    });

    return comments.map((comment) => new GetCommentDto(comment));
  }

  async create(
    userId: string,
    postId: string,
    commentData: CreateCommentDto,
  ): Promise<GetCommentDto> {
    const newComment = this.commentRepository.create({
      ...commentData,
      user: { id: userId },
      post: { id: postId },
    });

    const savedComment = await this.commentRepository.save(newComment);

    return new GetCommentDto(savedComment);
  }

  async getCommentCount(postId: string): Promise<{ count: number }> {
    const count = await this.commentRepository.count({
      where: { post: { id: postId } },
    });

    return { count };
  }
}
