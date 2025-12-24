import { ApiProperty } from '@nestjs/swagger';
import { ReactionsType } from '../../enums/reactionsTypeEnum';

export class CreateReactionDto {
  @ApiProperty({
    description: 'Type of the reaction (e.g., like, love, haha, etc.)',
  })
  reactionType: ReactionsType;
}
