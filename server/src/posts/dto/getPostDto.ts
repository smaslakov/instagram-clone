import { ApiProperty } from '@nestjs/swagger';
import { FileType } from '../../enums/postMediaTypeEnum';

export class GetPostDto {
  @ApiProperty({
    description: 'The unique identifier of the post.',
  })
  postId: string;

  @ApiProperty({
    description: 'The description of the post.',
    nullable: true,
  })
  description?: string;

  @ApiProperty({
    description: 'The URLs of the files attached to the post.',
    type: [String],
  })
  fileUrls: string[];

  @ApiProperty({
    description: 'The date when the post was created.',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'The date when the post was last updated.',
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'The number of likes the post has.',
  })
  likesNumber: number;

  @ApiProperty({
    description: 'The unique identifier of the user who created the post.',
  })
  userId: string;

  @ApiProperty({
    description: 'The username of the user who created the post.',
  })
  username: string;

  @ApiProperty({
    description: 'The URL of the user profile picture.',
    nullable: true,
  })
  profilePictureUrl?: string;
}
