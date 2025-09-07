import { Injectable } from "@nestjs/common";
import { Cat } from "./interfaces/cat.interface";
import { CreateCatDto } from "./dto/create-cat-dto";
import { UpdateCatDto } from "./dto/update-cat-dto";

@Injectable()
export class CatsService2 {
    private readonly cats : Cat[] = [];

 create(cat : Cat) : Cat {
    this.cats.push(cat)
    return cat
 }

 findAll(): Cat[]{
    return this.cats;
 }
 findOne(id: string): Cat {
    const cat =  this.cats.filter((cat: Cat) => cat.id === id)
    return cat[0];
 }
 update(id: string, updateCatDto : UpdateCatDto) : Cat {
    const index = this.cats.findIndex((cat)=> cat.id === id)
    this.cats[index] = {...this.cats[index], ...updateCatDto}
    return this.cats[index]
 }

 remove(id: string) : Cat[] {
  return  this.cats.filter((cat)=> cat.id !== id)
 }

}