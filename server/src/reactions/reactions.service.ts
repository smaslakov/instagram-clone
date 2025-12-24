import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PostEntity } from '../posts/posts.model';
import { ReactionEntity } from './reactions.model';
import { CreateReactionDto } from './dto/createReactionDto';
import { ReactionsType } from '../enums/reactionsTypeEnum';
import { CommentEntity } from '../comments/comments.model';

type EntityType = 'post' | 'comment';
@Injectable()
export class ReactionsService {
  constructor(
    @InjectRepository(ReactionEntity)
    private readonly reactionRepository: Repository<ReactionEntity>,
    @InjectRepository(PostEntity)
    private readonly postRepository: Repository<PostEntity>,
    @InjectRepository(CommentEntity)
    private readonly commentRepository: Repository<CommentEntity>,
  ) { }

  async createReaction(
    entityType: EntityType,
    entityId: string,
    userId: string,
    createReactionDto: CreateReactionDto,
  ) {
    const { reactionType } = createReactionDto;

    if (entityType === 'post') {
      const post = await this.postRepository.findOne({
        where: { id: entityId },
      });
      if (!post) {
        throw new BadRequestException('Post not found');
      }

      const reaction = this.reactionRepository.create({
        post: { id: entityId },
        reactionType,
        user: { id: userId },
      });

      await this.reactionRepository.save(reaction);

      if (reactionType === ReactionsType.LIKE) {
        post.likesNumber += 1;
        await this.postRepository.save(post);
      }

      return reaction;
    }

    if (entityType === 'comment') {
      const comment = await this.commentRepository.findOne({
        where: { id: entityId },
      });
      if (!comment) {
        throw new BadRequestException('Comment not found');
      }

      const reaction = this.reactionRepository.create({
        comment: { id: entityId },
        reactionType,
        user: { id: userId },
      });

      await this.reactionRepository.save(reaction);

      return reaction;
    }

    throw new BadRequestException('Invalid entity type');
  }

  async deleteReaction(id: string) {
    const reaction = await this.reactionRepository.findOne({
      where: { id },
      relations: ['post', 'comment'],
    });

    if (!reaction) {
      throw new NotFoundException('Reaction not found');
    }

    if (reaction.post) {
      const post = await this.postRepository.findOne({
        where: { id: reaction.post.id },
      });

      if (!post) {
        throw new BadRequestException('Post not found');
      }

      if (reaction.reactionType === ReactionsType.LIKE) {
        post.likesNumber -= 1;
        await this.postRepository.save(post);
      }
    } else if (reaction.comment) {
      const comment = await this.commentRepository.findOne({
        where: { id: reaction.comment.id },
      });

      if (!comment) {
        throw new BadRequestException('Comment not found');
      }
    } else {
      throw new BadRequestException('Invalid reaction entity');
    }

    await this.reactionRepository.delete(id);

    return { message: 'Reaction deleted successfully' };
  }

  getReactionsById(entityType: EntityType, entityID: string) {
    if (entityType === 'post') {
      return this.reactionRepository.find({
        where: { post: { id: entityID } },
      });
    }

    if (entityType === 'comment') {
      return this.reactionRepository.find({
        where: { comment: { id: entityID } },
      });
    }

    throw new BadRequestException('Invalid entity type');
  }

  async isReactedByUser(
    entityType: EntityType,
    entityId: string,
    userId: string,
  ): Promise<boolean> {
    let reaction: ReactionEntity | null;

    if (entityType === 'post') {
      reaction = await this.reactionRepository.findOne({
        where: {
          post: { id: entityId },
          user: { id: userId },
        },
      });
    } else if (entityType === 'comment') {
      reaction = await this.reactionRepository.findOne({
        where: {
          comment: { id: entityId },
          user: { id: userId },
        },
      });
    } else {
      throw new BadRequestException('Invalid entity type');
    }

    return !!reaction;
  }

  async deleteReactionByEntity(
    entityType: EntityType,
    entityId: string,
    userId: string,
  ) {
    let reaction: ReactionEntity | null;

    if (entityType === 'post') {
      reaction = await this.reactionRepository.findOne({
        where: {
          post: { id: entityId },
          user: { id: userId },
        },
        relations: ['post'],
      });

      if (reaction && reaction.post) {
        if (reaction.reactionType === ReactionsType.LIKE) {
          reaction.post.likesNumber -= 1;
          await this.postRepository.save(reaction.post);
        }
      }
    } else if (entityType === 'comment') {
      reaction = await this.reactionRepository.findOne({
        where: {
          comment: { id: entityId },
          user: { id: userId },
        },
      });
    } else {
      throw new BadRequestException('Invalid entity type');
    }

    if (!reaction) {
      throw new NotFoundException('Reaction not found');
    }

    await this.reactionRepository.delete(reaction.id);

    return { message: 'Reaction deleted successfully' };
  }
}
