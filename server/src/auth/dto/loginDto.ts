import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  ValidateIf,
} from 'class-validator';

export class LoginDto {
  @ApiPropertyOptional({
    description: 'The email address of the user',
    type: 'string',
    required: false,
  })
  @IsEmail()
  @ValidateIf((o) => !o.username)
  @IsNotEmpty({ message: 'email is required if username is not provided.' })
  email: string;

  @ApiPropertyOptional({
    description: 'The username of the user',
    type: 'string',
    required: false,
    minLength: 3,
    maxLength: 20,
  })
  @IsString()
  @Length(3, 20)
  @ValidateIf((o) => !o.email)
  @IsNotEmpty({ message: 'username is required if email is not provided.' })
  username: string;

  @ApiProperty({
    description: 'The password of the user',
    type: 'string',
  })
  @IsString()
  password: string;
}
