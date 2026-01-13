import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateValueDto } from './dto/create-value.dto';
import { UpdateValueDto } from './dto/update-value.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Value } from './entities/value.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ValueService {
  constructor(
    @InjectRepository(Value) private valueRepository: Repository<Value>,
  ) {}
  async createValue(createValueDto: CreateValueDto) {
    const value = this.valueRepository.create(createValueDto);
    return await this.valueRepository.save(value);
  }

  async getListValue() {
    const [list, total] = await this.valueRepository.findAndCount();
    return { list, total };
  }

  async getValueId(id: string) {
    return await this.valueRepository.findOneByOrFail({ id });
  }

  async updateValue(id: string, updateValueDto: UpdateValueDto) {
    const value = await this.valueRepository.preload({ id, ...updateValueDto });
    if (!value) {
      throw new NotFoundException('value not found');
    }
    return await this.valueRepository.save(value);
  }

  async deleteValue(id: string) {
    return await this.valueRepository.delete(id);
  }
}
