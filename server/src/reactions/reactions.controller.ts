import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { User } from '../customDecorators/userId.decorator';
import { CreateReactionDto } from './dto/createReactionDto';
import { ReactionsService } from './reactions.service';
import { ReactionQueryDto } from './dto/reactionQueryDto';
import { ReactionEntity } from './reactions.model';
import { ParamReactionIdDto } from './dto/reactionParamIdDto';

@ApiTags('reactions')
@ApiInternalServerErrorResponse({
  description: 'Internal Server Error.',
})
@Controller({
  path: 'reactions',
  version: '1',
})
export default class ReactionsController {
  constructor(private readonly reactionsService: ReactionsService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a reaction to a post or comment',
    description:
      'Creates a new reaction (e.g., like, dislike) for a post or comment. Exactly one of postId or commentId must be provided.',
  })
  @ApiOkResponse({
    description: 'The reaction has been successfully created.',
    type: ReactionEntity,
  })
  @ApiNotFoundResponse({
    description: 'The specified post or comment does not exist.',
  })
  @ApiBadRequestResponse({
    description:
      'Invalid request. Either both postId and commentId are provided, or neither is provided.',
  })
  @ApiQuery({
    name: 'postId',
    required: false,
    type: String,
    description:
      'The ID of the post to react to. Required if commentId is not provided.',
  })
  @ApiQuery({
    name: 'commentId',
    required: false,
    type: String,
    description:
      'The ID of the comment to react to. Required if postId is not provided.',
  })
  @ApiBody({
    description: 'Details of the reaction to create.',
    type: CreateReactionDto,
  })
  async createReaction(
    @Query() query: ReactionQueryDto,
    @User() userId: string,
    @Body() createReactionDto: CreateReactionDto,
  ) {
    const { postId, commentId } = query;

    if (!postId && !commentId) {
      throw new BadRequestException(
        'Either postId or commentId must be provided.',
      );
    }
    if (postId && commentId) {
      throw new BadRequestException(
        'Only one of postId or commentId should be provided.',
      );
    }

    if (postId) {
      return this.reactionsService.createReaction(
        'post',
        postId,
        userId,
        createReactionDto,
      );
    }
    return this.reactionsService.createReaction(
      'comment',
      commentId,
      userId,
      createReactionDto,
    );
  }

  @Delete()
  @ApiOperation({
    summary: 'Delete a reaction by post or comment',
    description:
      'Deletes a reaction for a specific post or comment. Exactly one of postId or commentId must be provided.',
  })
  @ApiOkResponse({
    description: 'The reaction has been successfully deleted.',
  })
  @ApiNotFoundResponse({
    description: 'The specified post or comment or reaction does not exist.',
  })
  @ApiBadRequestResponse({
    description:
      'Invalid request. Either both postId and commentId are provided, or neither is provided.',
  })
  @ApiQuery({
    name: 'postId',
    required: false,
    type: String,
    description:
      'The ID of the post to delete reaction for. Required if commentId is not provided.',
  })
  @ApiQuery({
    name: 'commentId',
    required: false,
    type: String,
    description:
      'The ID of the comment to delete reaction for. Required if postId is not provided.',
  })
  async deleteReactionByEntity(
    @Query() query: ReactionQueryDto,
    @User() userId: string,
  ) {
    const { postId, commentId } = query;

    if (!postId && !commentId) {
      throw new BadRequestException(
        'Either postId or commentId must be provided.',
      );
    }
    if (postId && commentId) {
      throw new BadRequestException(
        'Only one of postId or commentId should be provided.',
      );
    }

    if (postId) {
      return this.reactionsService.deleteReactionByEntity(
        'post',
        postId,
        userId,
      );
    }
    return this.reactionsService.deleteReactionByEntity(
      'comment',
      commentId,
      userId,
    );
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a reaction',
    description: 'Deletes a reaction by its ID.',
  })
  @ApiOkResponse({
    description: 'The reaction has been successfully deleted.',
  })
  @ApiNotFoundResponse({
    description: 'The specified reaction does not exist.',
  })
  @ApiBadRequestResponse({
    description: 'Invalid request. Reaction ID is required.',
  })
  async deleteReaction(@Param() { id }: ParamReactionIdDto) {
    if (!id) {
      throw new BadRequestException('Reaction ID is required.');
    }

    await this.reactionsService.deleteReaction(id);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all reactions for a post or comment',
    description:
      'Retrieves all reactions for a specific post or comment. Exactly one of postId or commentId must be provided.',
  })
  @ApiOkResponse({
    description: 'Returns an array of reactions.',
    type: [ReactionEntity],
  })
  @ApiNotFoundResponse({
    description: 'The specified post or comment does not exist.',
  })
  @ApiBadRequestResponse({
    description:
      'Invalid request. Either both postId and commentId are provided, or neither is provided.',
  })
  @ApiQuery({
    name: 'postId',
    required: false,
    type: String,
    description:
      'The ID of the post to get reactions for. Required if commentId is not provided.',
  })
  @ApiQuery({
    name: 'commentId',
    required: false,
    type: String,
    description:
      'The ID of the comment to get reactions for. Required if postId is not provided.',
  })
  async getReactions(@Query() query: ReactionQueryDto) {
    const { postId, commentId } = query;

    if (!postId && !commentId) {
      throw new BadRequestException(
        'Either postId or commentId must be provided.',
      );
    }
    if (postId && commentId) {
      throw new BadRequestException(
        'Only one of postId or commentId should be provided.',
      );
    }

    if (postId) {
      return this.reactionsService.getReactionsById('post', postId);
    }
    return this.reactionsService.getReactionsById('comment', commentId);
  }

  @Get('is-reacted-by-user')
  @ApiOperation({
    summary: 'Check if a user has reacted to a post or comment',
    description:
      'Determines whether the current user has already reacted to a specific post or comment. Exactly one of postId or commentId must be provided.',
  })
  @ApiOkResponse({
    description: 'Returns a boolean indicating if the user has reacted.',
    type: Boolean,
  })
  @ApiNotFoundResponse({
    description: 'The specified post or comment does not exist.',
  })
  @ApiBadRequestResponse({
    description:
      'Invalid request. Either both postId and commentId are provided, or neither is provided.',
  })
  @ApiQuery({
    name: 'postId',
    required: false,
    type: String,
    description:
      'The ID of the post to check for reactions. Required if commentId is not provided.',
  })
  @ApiQuery({
    name: 'commentId',
    required: false,
    type: String,
    description:
      'The ID of the comment to check for reactions. Required if postId is not provided.',
  })
  async isReactedByUser(
    @Query() query: ReactionQueryDto,
    @User() userId: string,
  ) {
    const { postId, commentId } = query;

    if (!postId && !commentId) {
      throw new BadRequestException(
        'Either postId or commentId must be provided.',
      );
    }
    if (postId && commentId) {
      throw new BadRequestException(
        'Only one of postId or commentId should be provided.',
      );
    }

    if (postId) {
      return this.reactionsService.isReactedByUser('post', postId, userId);
    }
    return this.reactionsService.isReactedByUser('comment', commentId, userId);
  }
}
