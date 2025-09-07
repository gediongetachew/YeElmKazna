import { Body, Controller, Delete, Get, Param, Post, Put, UseInterceptors,  } from "@nestjs/common";
import {Cat} from "./interfaces/cat.interface";
import { CreateCatDto } from "./dto/create-cat-dto";
import { UpdateCatDto } from "./dto/update-cat-dto";
import { CatService } from "./cats.service";
import { UpdateValidationPipe } from "src/pipes/update-validation2.pipe";
import { ParseIntPipe } from "src/pipes/parse-int-pipe";



@Controller('cats')
export class catsController {
    constructor(private readonly catsService : CatService) {}

    @Get()
    async findAll(): Promise<Cat[]> {
       return await this.catsService.findAll()
    }

    @Get(':id')
    findOne(@Param('id', new ParseIntPipe()) id : string): Cat {
       return this.catsService.findOne(id)
    }
    @Post()
    create(@Body() creatCatDto: CreateCatDto) : Cat {
       return this.catsService.create(creatCatDto)
    }

    @Put(':id')
    update(@Param('id') id : string, @Body(new UpdateValidationPipe()) updateCatDto : UpdateCatDto) : Cat {
        return this.catsService.update(id, updateCatDto)
    }
    @Delete(':id')
    remove(@Param('id') id : string) : Cat[] {
        return  this.catsService.remove(id)
    }
}