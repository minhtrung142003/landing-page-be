import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsString } from 'class-validator';
import { IsStringNotEmpty } from 'src/common/decorators/string.decorator';
import { UserStatus } from '../users.enum';

export class CreateUserDto {
  @ApiProperty()
  @IsStringNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  code: string;

  @ApiPropertyOptional()
  @IsString()
  email: string;

  @ApiProperty()
  @IsString()
  phone: string;

  @ApiProperty()
  @IsStringNotEmpty()
  password: string;

  @ApiProperty({ enum: UserStatus, default: UserStatus.ACTIVE })
  @IsEnum(UserStatus)
  status: UserStatus;
}
