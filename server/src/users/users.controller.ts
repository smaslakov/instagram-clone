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
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUserDto } from './dto/createUserDto';
import UsersService from './users.service';
import { ParamsUserIdDto } from './dto/paramsUserIdDto';
import { QueryUsernameOrEmailDto } from './dto/queryUsernameOrEmailDto';
import { UpdateUserDto } from './dto/updateUserDto';

@ApiTags('users')
@ApiInternalServerErrorResponse({
  description: 'Internal Server Error.',
})
@Controller({
  path: 'users',
  version: '1',
})
export default class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiCreatedResponse({
    description: 'The user has been successfully created.',
  })
  @ApiBody({ type: CreateUserDto })
  async create(@Body() userData: CreateUserDto) {
      return this.usersService.create(userData);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiOkResponse({
    description: 'Return a single User.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  async getById(@Param() { id }: ParamsUserIdDto) {
    return this.usersService.getById(id);
  }

  @Get()
  @ApiOperation({ summary: 'Get user by username or email' })
  @ApiOkResponse({
    description: 'Return a single user.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  @ApiQuery({
    name: 'username',
    description: 'The username of the user',
    required: false,
    type: 'string',
  })
  @ApiQuery({
    name: 'email',
    description: 'The email of the user',
    required: false,
    type: 'string',
  })
  async getByUsernameOrEmail(@Query() query: QueryUsernameOrEmailDto) {
    const { username, email } = query;
    return this.usersService.getBy(username, email);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiCreatedResponse({
    description: 'The user has been successfully updated.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  @ApiBody({ type: UpdateUserDto })
  async update(@Param() { id }: ParamsUserIdDto, @Body() post: UpdateUserDto) {
    return this.usersService.update(id, post);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user' })
  @ApiNoContentResponse({
    description: 'The user has been successfully deleted.',
  })
  @ApiNotFoundResponse({
    description: 'Not Found.',
  })
  async delete(@Param() { id }: ParamsUserIdDto) {
    return this.usersService.delete(id);
  }
}
