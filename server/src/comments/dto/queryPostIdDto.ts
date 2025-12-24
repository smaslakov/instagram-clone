import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class QueryPostIdDto {
  @ApiProperty({
    description: 'The ID of post',
    type: 'string',
  })
  @IsUUID()
  postId: string;
}
