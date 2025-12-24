import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class ParamsUserIdDto {
  @ApiProperty({
    description: 'The Id of user',
    type: 'string',
  })
  @IsUUID()
  id: string;
}
