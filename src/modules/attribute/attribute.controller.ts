import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AttributeService } from './attribute.service';
import { CreateAttributeDto } from './dto/create-attribute.dto';
import { UpdateAttributeDto } from './dto/update-attribute.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('attribute')
export class AttributeController {
  constructor(private attributeService: AttributeService) {}

  @ApiOperation({ summary: 'Create attribute' })
  @Post()
  createAttribute(@Body() createAttributeDto: CreateAttributeDto) {
    return this.attributeService.createAttribute(createAttributeDto);
  }

  @ApiOperation({ summary: 'Get list attribute' })
  @Get()
  getListAttribute() {
    return this.attributeService.getListAttribute();
  }

  @ApiOperation({ summary: 'Get attribute id' })
  @Get(':id')
  getAttributeId(@Param('id') id: string) {
    return this.attributeService.getAttributeId(id);
  }

  @ApiOperation({ summary: 'Update attribute' })
  @Patch(':id')
  updateAttribute(
    @Param('id') id: string,
    @Body() updateAttributeDto: UpdateAttributeDto,
  ) {
    return this.attributeService.updateAttribute(id, updateAttributeDto);
  }

  @ApiOperation({ summary: 'Delete attribute' })
  @Delete(':id')
  deleteAttribute(@Param('id') id: string) {
    return this.attributeService.deleteAttribute(id);
  }
}
