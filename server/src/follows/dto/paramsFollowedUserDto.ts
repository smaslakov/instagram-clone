import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class ParamsFollowedIdDto {
  @ApiProperty({
    description: 'The id of followed user',
    type: 'string',
  })
  @IsUUID()
  id: string;
}
