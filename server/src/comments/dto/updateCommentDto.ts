import { PartialType } from '@nestjs/swagger';
import { CreateCommentDto } from './createCommentDto';

export class UpdateCommentDto extends PartialType(CreateCommentDto) {}
