import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Patch,
  UseInterceptors,
  UploadedFiles,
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
  ApiConsumes,
} from '@nestjs/swagger';
import { FilesInterceptor } from '@nestjs/platform-express';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/createPostDto';
import { UpdatePostDto } from './dto/updatePostDto';
import { ParamsPostIdDto } from './dto/paramsPostIdDto';
import { FileValidationPipe } from '../pipes/fileValidationPipe';
import { User } from '../customDecorators/userId.decorator';
import { GetPostDto } from './dto/getPostDto';

@ApiTags('posts')
@ApiInternalServerErrorResponse({
  description: 'Internal Server Error.',
})
@Controller({
  path: 'posts',
  version: '1',
})
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get post by ID' })
  @ApiOkResponse({
    description: 'Return a single post.',
    type: GetPostDto,
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  async getById(@Param() { id }: ParamsPostIdDto) {
    return this.postsService.getById(id);
  }

  @Get()
  @ApiOperation({ summary: 'Get posts by user Id' })
  @ApiOkResponse({
    description: 'Return posts of specified user.',
    type: [GetPostDto],
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  async getByUserId(@User() userId: string) {
    return this.postsService.getByUserId(userId);
  }

  @Post()
  @UseInterceptors(FilesInterceptor('files'))
  @ApiOperation({ summary: 'Create a new post' })
  @ApiCreatedResponse({
    description: 'The post has been successfully created.',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
        description: {
          type: 'string',
          description: 'The description of the post.',
        },
      },
    },
  })
  @ApiConsumes('multipart/form-data')
  async create(
    @User() userId: string,
    @UploadedFiles(new FileValidationPipe()) files: Express.Multer.File[],
    @Body() postData: CreatePostDto,
  ) {
    return this.postsService.create(postData, userId, files);
  }

  @Patch(':id')
  @UseInterceptors(FilesInterceptor('files'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
          nullable: true,
        },
        description: {
          type: 'string',
          description: 'The description of the post.',
          nullable: true,
        },
      },
    },
  })
  @ApiOperation({ summary: 'Update a post' })
  @ApiCreatedResponse({
    description: 'The post has been successfully updated.',
    type: GetPostDto,
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  async update(
    @Param() { id }: ParamsPostIdDto,
    @Body() post: UpdatePostDto,
    @UploadedFiles(new FileValidationPipe()) files: Express.Multer.File[],
  ) {
    return this.postsService.update(id, post, files);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a post' })
  @ApiNoContentResponse({
    description: 'The post has been successfully deleted.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  async delete(@Param() { id }: ParamsPostIdDto) {
    return this.postsService.delete(id);
  }
}
