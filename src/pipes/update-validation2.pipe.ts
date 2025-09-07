import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";

@Injectable()
export class UpdateValidationPipe implements PipeTransform<any> {
  async  transform(value: any, {metatype}: ArgumentMetadata) {
        if((!metatype || !this.toValidate(metatype))){
            return value
        }
        const object: Object = plainToInstance(value, metatype)
        const error = await validate(object)
        if(error.length > 0 ){
            throw new BadRequestException('validation error');
        } 
        return value;
    }

    private toValidate(metatype: Function) {
        const types: Function[] = [String,Number,Boolean,Array,Object]
        return !types.includes(metatype);
    }
}