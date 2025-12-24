import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { User } from '../customDecorators/userId.decorator';
import { SuggestionsService } from './suggections.service';
import { QueryLimitDto } from './dto/queryLimitDto';
import { GetPostDto } from '../posts/dto/getPostDto';
import { QueryPaginationDto } from './dto/queryPaginationDto';

@ApiTags('suggestions')
@Controller({
  path: 'suggestions',
  version: '1',
})
export class SuggestionsController {
  constructor(private readonly suggestionsService: SuggestionsService) {}

  @Get('posts')
  @ApiOperation({ summary: 'Get post suggestions for the user' })
  @ApiOkResponse({ description: 'List of suggested posts', type: [GetPostDto] })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getPostSuggestions(
    @User() userId: string,
    @Query() { page, limit }: QueryPaginationDto,
  ) {
    return this.suggestionsService.getPostSuggestions(userId, page, limit);
  }

  @Get('users')
  @ApiOperation({ summary: 'Get user suggestions for the user' })
  @ApiOkResponse({ description: 'List of suggested users' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getUserSuggestions(
    @User() userId: string,
    @Query() { limit }: QueryLimitDto,
  ) {
    return this.suggestionsService.getUserSuggestions(userId, limit);
  }
}
