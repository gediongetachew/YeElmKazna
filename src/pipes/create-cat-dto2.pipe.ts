import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class CreateCatDtoValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if(!value || typeof value !== 'object') {
        throw new BadRequestException('invalid reequest object')
     }

      value.breed = value.breed ? value.breed.toUpperCase() : value.breed;
      value.color = value.color ? value.color.trim() : value.color;
      
     
     if(value.cutnessRating !== undefined){
      const parsedInt = parseInt(value.cutness, 10);
      if(isNaN(parsedInt)){
        throw new BadRequestException('parse intiger error')
      }
      value.cutnessRating = parsedInt

     } else{
        value.cutnessRating = 5;
     }

   return value;
    
  }
}