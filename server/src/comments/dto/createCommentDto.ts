import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsString,
  MaxLength,
  ValidateIf,
  IsNotEmpty,
} from 'class-validator';
import { CommentMediaType } from '../../enums/commentMediaTypeEnum';

export class CreateCommentDto {
  @ApiPropertyOptional({
    description: 'The content of the comment.',
    maxLength: 500,
    required: false,
    type: 'string',
  })
  @IsString()
  @MaxLength(500)
  @ValidateIf((o) => !o.mediaType)
  @IsNotEmpty({ message: 'Content is required if media type is not provided.' })
  content?: string;

  @ApiPropertyOptional({
    description: 'The type of media attached to the comment.',
    enum: CommentMediaType,
    required: false,
  })
  @IsEnum(CommentMediaType)
  @ValidateIf((o) => !o.content)
  @IsNotEmpty({ message: 'Media type is required if content is not provided.' })
  mediaType?: CommentMediaType;

  @ApiPropertyOptional({
    description: 'The URL of the media (if any) attached to the comment.',
    required: false,
    type: 'string',
  })
  @IsString()
  @ValidateIf((o) => o.mediaType)
  @IsNotEmpty({ message: 'Media url is required if media type is provided.' })
  mediaUrl?: string;
}
