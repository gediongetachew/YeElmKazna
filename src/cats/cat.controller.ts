import {
  Controller,
  Get,
  Post,
  Delete,
  Put,
  Body,
  Param,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { CatService } from './cats.service';
import { CreateCatDto } from './dto/create-cat-dto';
import { UpdateCatDto } from './dto/update-cat-dto';
import { Cat } from './interfaces/cat.interface';
import { ParseIntPipe } from 'src/pipes/parse-int.pipe';
import { CreateCatDtoPipe } from 'src/pipes/create-cat-dto.pipe';
import { UpdateCatDtoValidatPipe } from 'src/pipes/update-validation.pipe';
import { Roles } from 'src/Decorators/roles.decorator';
import { RolesGurd } from 'src/Gurds/roles.guard';


@Controller('cats')
export class CatsController {
  constructor(private readonly CatService: CatService) {}

  @Get()
  async findAll(): Promise<Cat[]> {
    return this.CatService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Cat {
    return this.CatService.findOne(id);
  }

  @Post()
  @UseGuards(RolesGurd)
  @Roles(['Admin'])
  create(@Body( new CreateCatDtoPipe()) createCatDto: CreateCatDto): Cat {
    return this.CatService.create(createCatDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body( new UpdateCatDtoValidatPipe()) updateCatDto: UpdateCatDto): Cat {
    return this.CatService.update(id, updateCatDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Cat[] {
    return this.CatService.remove(id);
  }
}
