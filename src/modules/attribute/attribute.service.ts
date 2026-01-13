import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAttributeDto } from './dto/create-attribute.dto';
import { UpdateAttributeDto } from './dto/update-attribute.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Attribute } from './entities/attribute.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AttributeService {
  constructor(
    @InjectRepository(Attribute)
    private attributeRepository: Repository<Attribute>,
  ) {}
  async createAttribute(createAttributeDto: CreateAttributeDto) {
    const attribute = this.attributeRepository.create(createAttributeDto);
    return await this.attributeRepository.save(attribute);
  }

  async getListAttribute() {
    return await this.attributeRepository.find();
  }

  async getAttributeId(id: string) {
    return await this.attributeRepository.findOneByOrFail({ id });
  }

  async updateAttribute(id: string, updateAttributeDto: UpdateAttributeDto) {
    const attribute = await this.attributeRepository.preload({
      id,
      ...updateAttributeDto,
    });
    if (!attribute) {
      throw new NotFoundException('Attribute not found');
    }
    return await this.attributeRepository.save(attribute);
  }

  async deleteAttribute(id: string) {
    return await this.attributeRepository.delete(id);
  }
}
