import { Injectable } from "@nestjs/common";
import { Cat } from "./interfaces/cat.interface";
import { UpdateCatDto } from "./dto/update-cat-dto";


@Injectable()
export class CatService {
  
    private readonly cats: Cat[] = []

    create(cat: Cat) {
        this.cats.push(cat)
        return cat
    }

    findAll() : Cat[] {
        return this.cats
    }

    findOne(id: string) : Cat {
        const cat = this.cats.filter((cat)=> cat.id === id)
        return cat[0]
    }
    
    remove(id: string)  {
        const index = this.cats.findIndex((cat)=> cat.id === id)
        this.cats.splice(index, 1)
        return this.cats
    }
    update(id:string, cat:UpdateCatDto) {
       const index = this.cats.findIndex((cat)=> cat.id === id)
       this.cats[index] = {...this.cats[index], ...cat}
        return this.cats[index]
    }

}