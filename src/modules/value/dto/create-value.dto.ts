import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString } from 'class-validator';
import { IsStringNotEmpty } from 'src/common/decorators/string.decorator';
import { ValueStatus } from '../value.enum';
import { ApiPropertyOptionalCustom } from 'src/common/decorators/swagger.decorator';

export class CreateValueDto {
  @ApiProperty()
  @IsStringNotEmpty()
  value: string;

  @ApiProperty()
  @IsString()
  code: string;

  @ApiPropertyOptionalCustom()
  image: string;

  @ApiPropertyOptionalCustom({ enum: ValueStatus, default: ValueStatus.ACTIVE })
  @IsEnum(ValueStatus)
  status: ValueStatus;
}
