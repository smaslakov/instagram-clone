import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreatePostDto {
  @ApiPropertyOptional({
    description: 'The description of the post.',
    required: false,
    type: 'string',
  })
  @IsString()
  description?: string;
}
