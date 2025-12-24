import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiBody,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiQuery,
} from '@nestjs/swagger';
import CommentsService from './comments.service';
import { CreateCommentDto } from './dto/createCommentDto';
import { UpdateCommentDto } from './dto/updateCommentDto';
import { QueryPostIdDto } from './dto/queryPostIdDto';
import { ParamsCommentIdDto } from './dto/paramsCommentIdDto';
import { User } from '../customDecorators/userId.decorator';

@ApiTags('comments')
@ApiInternalServerErrorResponse({
  description: 'Internal Server Error.',
})
@Controller({
  path: 'comments',
  version: '1',
})
export default class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a comment by ID' })
  @ApiOkResponse({
    description: 'The comment has been successfully updated.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  @ApiBody({ type: UpdateCommentDto })
  async update(
    @Param() { id }: ParamsCommentIdDto,
    @Body() postData: UpdateCommentDto,
    @User() userId: string,
  ) {
    return this.commentsService.update(userId, id, postData);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a comment by ID' })
  @ApiNoContentResponse({
    description: 'The comment has been successfully deleted.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  async delete(@Param() { id }: ParamsCommentIdDto) {
    return this.commentsService.delete(id);
  }

  @Get()
  @ApiOperation({ summary: 'Get comments by post ID' })
  @ApiOkResponse({
    description: 'Return comments for the specified post.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  @ApiQuery({
    name: 'postId',
    description: 'The ID of the post to get comments for',
    required: true,
    type: 'string',
  })
  async getByPostId(@Query() { postId }: QueryPostIdDto) {
    return this.commentsService.getByPostId(postId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new comment' })
  @ApiCreatedResponse({
    description: 'The comment has been successfully created.',
  })
  @ApiQuery({
    name: 'postId',
    description: 'The ID of the post to create comment for',
    required: true,
    type: 'string',
  })
  @ApiBody({ type: CreateCommentDto })
  async create(
    @Query() { postId }: QueryPostIdDto,
    @Body() postData: CreateCommentDto,
    @User() userId: string,
  ) {
    return this.commentsService.create(userId, postId, postData);
  }

  @Get('count')
  @ApiOperation({ summary: 'Get the number of comments for a post by ID' })
  @ApiOkResponse({
    description: 'Return the number of comments for the specified post.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  @ApiQuery({
    name: 'postId',
    description: 'The ID of the post to count comments for',
    required: true,
    type: 'string',
  })
  async getCommentCount(@Query() { postId }: QueryPostIdDto) {
    return this.commentsService.getCommentCount(postId);
  }
}
