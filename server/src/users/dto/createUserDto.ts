import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  ValidateIf,
} from 'class-validator';
import { Expose } from 'class-transformer';
export class CreateUserDto {
  @ApiProperty({
    description: 'The email address of the user',
    type: 'string',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'The username of the user',
    type: 'string',
    minLength: 3,
    maxLength: 20,
  })
  @IsString()
  @Length(3, 20)
  username: string;

  @ApiPropertyOptional({
    description: 'The bio of the user, which is optional',
    type: 'string',
  })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional({
    description: 'The profile picture URL of the user, which is optional',
    type: 'string',
  })
  @IsOptional()
  @IsString()
  profilePictureUrl?: string;

  @ApiProperty({
    description: 'The password of the user',
    type: 'string',
  })
  @ValidateIf((o) => !o.password)
  @IsNotEmpty({ message: 'password is required if no providerId is provided' })
  @IsString()
  password: string;

  @ApiProperty({
    description: 'The provider ID of the user',
    type: 'string',
  })
  @ValidateIf((o) => !o.password)
  @IsNotEmpty({ message: 'providerId is required if no password is provided' })
  @IsString()
  providerId: string;
}
