import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class ParamReactionIdDto {
  @ApiProperty({
    description: 'The id of reaction',
    type: 'string',
  })
  @IsUUID()
  id: string;
}
