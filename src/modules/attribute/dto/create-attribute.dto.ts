import { ApiProperty } from '@nestjs/swagger';
import { IsStringNotEmpty } from 'src/common/decorators/string.decorator';
import { ApiPropertyOptionalCustom } from 'src/common/decorators/swagger.decorator';
import { AttributeStatus } from '../attribute.enum';
import { IsEnum } from 'class-validator';

export class CreateAttributeDto {
  @ApiProperty()
  @IsStringNotEmpty()
  name: string;

  @ApiProperty()
  @IsStringNotEmpty()
  code: string;

  @ApiPropertyOptionalCustom({
    enum: AttributeStatus,
    default: AttributeStatus.ACTIVE,
  })
  @IsEnum(AttributeStatus)
  status: AttributeStatus;
}
