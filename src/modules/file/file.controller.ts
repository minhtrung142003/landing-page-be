import { Controller, Get, Post, Body } from '@nestjs/common';
import { FileService } from './file.service';
import { CreateFileDto } from './dto/create-file.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('file')
export class FileController {
  constructor(private fileService: FileService) {}

  @ApiOperation({ summary: 'Create file' })
  @Post()
  createFile(@Body() createFileDto: CreateFileDto) {
    return this.fileService.createFile(createFileDto);
  }

  @ApiOperation({ summary: 'Get list file' })
  @Get()
  getListFile() {
    return this.fileService.getListFile();
  }
}
