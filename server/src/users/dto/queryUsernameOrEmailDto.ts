import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, ValidateIf } from 'class-validator';

export class QueryUsernameOrEmailDto {
  @ApiProperty({
    description: 'The username of user',
    type: 'string',
  })
  @IsString()
  @ValidateIf((o) => !o.email)
  @IsNotEmpty({ message: 'username is required if email is not provided.' })
  username: string;

  @ApiPropertyOptional({
    description: 'The email address of the user',
    type: 'string',
    required: false,
  })
  @IsEmail()
  @ValidateIf((o) => !o.username)
  @IsNotEmpty({ message: 'email is required if username is not provided.' })
  email: string;
}
