import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  Query,
} from '@nestjs/common';
import { KaznaService } from './kazna.service';
import { Prisma } from '@prisma/client';
import { Roles } from 'src/Decorators/roles.decorator';
import { CacheInterceptor } from '@nestjs/cache-manager';

@UseInterceptors(CacheInterceptor)
@Controller('fatwas')
export class KaznaController {
  constructor(private readonly kaznaService: KaznaService) {}

  @Post()
  @Roles(['ADMIN'])
  create(@Body() createKaznaDto: Prisma.KaznaCreateInput) {
    return this.kaznaService.create(createKaznaDto);
  }

  @Post('questions')
  createQuestion(@Body() question: Prisma.RequestedFatwasCreateInput) {
    return this.kaznaService.createQuestion(question);
  }

  @Get('questions')
  findAllQuestions() {
    return this.kaznaService.findAllQuestions();
  }
  @Get('questions/:id')
  findOneQuestion(@Param('id') id: string) {
    return this.kaznaService.findOneQuestion(+id);
  }

  @Get('category/:category')
  findCategory(@Param('category') category: string) {
    return this.kaznaService.findCategory(category);
  }

  @Get('questions/category/:category')
  findQuestionsByCategory(@Param('category') category: string) {
    return this.kaznaService.findQuestionsByCategory(category);
  }

  @Get()
  findAll() {
    return this.kaznaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.kaznaService.findOne(+id);
  }

  @Patch(':id')
  @Roles(['ADMIN'])
  update(
    @Param('id') id: number,
    @Body() updateKaznaDto: Prisma.KaznaUpdateInput,
  ) {
    return this.kaznaService.update(+id, updateKaznaDto);
  }

  @Delete(':id')
  @Roles(['ADMIN'])
  remove(@Param('id') id: string) {
    return this.kaznaService.remove(+id);
  }
}
