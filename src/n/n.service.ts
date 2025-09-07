import { Injectable } from '@nestjs/common';
import { CreateNDto } from './dto/create-n.dto';
import { UpdateNDto } from './dto/update-n.dto';

@Injectable()
export class NService {
  create(createNDto: CreateNDto) {
    return 'This action adds a new n';
  }

  findAll() {
    return `This action returns all n`;
  }

  findOne(id: number) {
    return `This action returns a #${id} n`;
  }

  update(id: number, updateNDto: UpdateNDto) {
    return `This action updates a #${id} n`;
  }

  remove(id: number) {
    return `This action removes a #${id} n`;
  }
}
