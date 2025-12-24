import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class ParamsPostIdDto {
  @ApiProperty({
    description: 'The ID of post',
    type: 'string',
  })
  @IsUUID()
  id: string;
}
