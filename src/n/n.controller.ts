import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NService } from './n.service';
import { CreateNDto } from './dto/create-n.dto';
import { UpdateNDto } from './dto/update-n.dto';

@Controller('n')
export class NController {
  constructor(private readonly nService: NService) {}

  @Post()
  create(@Body() createNDto: CreateNDto) {
    return this.nService.create(createNDto);
  }

  @Get()
  findAll() {
    return this.nService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNDto: UpdateNDto) {
    return this.nService.update(+id, updateNDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nService.remove(+id);
  }
}
