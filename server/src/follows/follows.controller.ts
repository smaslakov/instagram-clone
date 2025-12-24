import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  BadRequestException,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { FollowsService } from './follows.service';
import { User } from '../customDecorators/userId.decorator';
import { ParamsFollowedIdDto } from './dto/paramsFollowedUserDto';

@ApiTags('follows')
@ApiInternalServerErrorResponse({
  description: 'Internal Server Error.',
})
@Controller({
  path: 'follows',
  version: '1',
})
export class FollowsController {
  constructor(private readonly followsService: FollowsService) {}

  @Post(':id')
  @ApiOperation({
    summary: 'Follow a user',
    description: 'Follow a user by their ID',
  })
  @ApiParam({ name: 'id', description: 'ID of the user to follow' })
  @ApiCreatedResponse({ description: 'Successfully followed the user' })
  @ApiBadRequestResponse({ description: 'Already following this user' })
  @ApiNotFoundResponse({ description: 'User not found' })
  async addFollow(
    @User() userId: string,
    @Param() { id }: ParamsFollowedIdDto,
  ) {
    if (userId === id) {
      throw new BadRequestException('You cannot follow yourself');
    }

    return this.followsService.addFollow(userId, id);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Unfollow a user',
    description: 'Unfollow a user by their ID',
  })
  @ApiParam({ name: 'id', description: 'ID of the user to unfollow' })
  @ApiCreatedResponse({ description: 'Successfully unfollowed the user' })
  @ApiBadRequestResponse({ description: 'Not following this user' })
  @ApiNotFoundResponse({ description: 'User not found' })
  async removeFollow(
    @User() userId: string,
    @Param() { id }: ParamsFollowedIdDto,
  ) {
    return this.followsService.removeFollow(userId, id);
  }

  @Get('followers')
  @ApiOperation({
    summary: 'Get follows',
    description: 'Get all users who follow the current user',
  })
  @ApiCreatedResponse({
    description: 'List of follows returned successfully',
  })
  @ApiNotFoundResponse({ description: 'User not found' })
  async getFollowers(@User() userId: string) {
    return this.followsService.getFollowers(userId);
  }

  @Get('following')
  @ApiOperation({
    summary: 'Get following',
    description: 'Get all users the current user is following',
  })
  @ApiCreatedResponse({
    description: 'List of following users returned successfully',
  })
  @ApiNotFoundResponse({ description: 'User not found' })
  async getFollowing(@User() userId: string) {
    return this.followsService.getFollowing(userId);
  }

  @Get('mutual-followers/:id')
  @ApiOperation({
    summary: 'Get mutual followers',
    description:
      'Get the number of mutual followers between the current user and another user',
  })
  @ApiParam({ name: 'id', description: 'ID of the other user' })
  @ApiOkResponse({
    description: 'Number of mutual followers returned successfully',
  })
  @ApiNotFoundResponse({ description: 'One or both users not found' })
  async getMutualFollowers(
    @User() userId: string,
    @Param() { id }: ParamsFollowedIdDto,
  ) {
    if (userId === id) {
      throw new BadRequestException('You cannot follow yourself');
    }

    return this.followsService.getMutualFollowers(userId, id);
  }
}
