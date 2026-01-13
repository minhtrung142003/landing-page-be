import { Injectable } from '@nestjs/common';
import { CreateFileDto } from './dto/create-file.dto';

@Injectable()
export class FileService {
  createFile(createFileDto: CreateFileDto) {
    return 'This action adds a new file';
  }

  getListFile() {
    return `This action returns all file`;
  }
}
