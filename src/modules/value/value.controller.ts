import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ValueService } from './value.service';
import { CreateValueDto } from './dto/create-value.dto';
import { UpdateValueDto } from './dto/update-value.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('value')
export class ValueController {
  constructor(private valueService: ValueService) {}

  @ApiOperation({ summary: 'Create value' })
  @Post()
  createValue(@Body() createValueDto: CreateValueDto) {
    return this.valueService.createValue(createValueDto);
  }

  @ApiOperation({ summary: 'Get list value' })
  @Get()
  getListValue() {
    return this.valueService.getListValue();
  }

  @ApiOperation({ summary: 'Get value id' })
  @Get(':id')
  getValueId(@Param('id') id: string) {
    return this.valueService.getValueId(id);
  }

  @ApiOperation({ summary: 'Update value' })
  @Patch(':id')
  updateValue(@Param('id') id: string, @Body() updateValueDto: UpdateValueDto) {
    return this.valueService.updateValue(id, updateValueDto);
  }

  @ApiOperation({ summary: 'Delete value' })
  @Delete(':id')
  deleteValue(@Param('id') id: string) {
    return this.valueService.deleteValue(id);
  }
}
