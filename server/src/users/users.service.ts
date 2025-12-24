import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { UserEntity } from './users.model';
import { CreateUserDto } from './dto/createUserDto';
import { UpdateUserDto } from './dto/updateUserDto';

@Injectable()
export default class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);

    return bcrypt.hash(password, salt);
  }

  async create(userData: CreateUserDto) {
    const { password, providerId, ...user } = userData;

    if (!password && !providerId) {
      throw new Error('Password or providerId is required');
    }
    let newUser: CreateUserDto;
    if (providerId) {
      newUser = { ...user, providerId, password: null };
    } else {
      const hashedPassword = await this.hashPassword(password);
      newUser = { ...user, password: hashedPassword, providerId: null };
    }

    return this.usersRepository.save(newUser);
  }

  async getById(id: string) {
    return this.usersRepository.findOneBy({ id });
  }

  async getByProviderId(providerId: string) {
    return this.usersRepository.findOneBy({ providerId });
  }

  async getBy(username?: string, email?: string) {
    return this.usersRepository.findOneBy([{ username }, { email }]);
  }

  async update(id: string, userData: UpdateUserDto) {
    const user = await this.usersRepository.preload({
      id,
      ...userData,
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return this.usersRepository.save(user);
  }

  async delete(id: string) {
    const user = this.usersRepository.findBy({ id });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return this.usersRepository.delete(id);
  }
}
