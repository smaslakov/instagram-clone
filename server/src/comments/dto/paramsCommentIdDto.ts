import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class ParamsCommentIdDto {
  @ApiProperty({
    description: 'The ID of comment',
    type: 'string',
  })
  @IsUUID()
  id: string;
}
