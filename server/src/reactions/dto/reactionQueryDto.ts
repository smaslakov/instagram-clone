import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, ValidateIf, IsUUID } from 'class-validator';

export class ReactionQueryDto {
  @ApiPropertyOptional({
    description: 'The ID of the post to react to',
    type: 'string',
    required: false,
  })
  @IsUUID()
  @ValidateIf((o) => !o.commentId)
  @IsNotEmpty({ message: 'postId is required if commentId is not provided.' })
  postId?: string;

  @ApiPropertyOptional({
    description: 'The ID of the comment to react to',
    type: 'string',
    required: false,
  })
  @IsUUID()
  @ValidateIf((o) => !o.postId)
  @IsNotEmpty({ message: 'commentId is required if postId is not provided.' })
  commentId?: string;
}
