import { ApiProperty } from '@nestjs/swagger';
import { CommentEntity } from '../comments.model';

export class GetCommentDto {
  @ApiProperty({
    description: 'URL to the user profile picture',
    type: String,
  })
  profilePictureUrl: string;

  @ApiProperty({
    description: 'Username of the comment author',
    type: String,
  })
  username: string;

  @ApiProperty({
    description: 'Text content of the comment',
    type: String,
  })
  commentText: string;

  @ApiProperty({
    description: 'Date when the comment was created',
    type: Date,
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Unique identifier of the comment',
    type: String,
  })
  id: string;

  @ApiProperty({
    description: 'User ID of the comment author',
    type: String,
  })
  userId: string;

  constructor(data: Partial<CommentEntity>) {
    this.profilePictureUrl = data.user?.profilePictureUrl || '';
    this.username = data.user?.username || '';
    this.commentText = data.content || '';
    this.createdAt = data.createdAt || new Date();
    this.id = data.id || '';
    this.userId = data.user?.id || '';
  }
}
