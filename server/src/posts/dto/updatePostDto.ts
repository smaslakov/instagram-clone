import { PartialType } from '@nestjs/swagger';
import { CreatePostDto } from './createPostDto';

export class UpdatePostDto extends PartialType(CreatePostDto) {}
