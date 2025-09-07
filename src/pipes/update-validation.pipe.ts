import { PipeTransform, Injectable, ArgumentMetadata, BadGatewayException } from "@nestjs/common";
import { validate } from "class-validator";
import { plainToInstance } from "class-transformer";

@Injectable()
export class UpdateCatDtoValidatPipe implements PipeTransform<any> {
  async  transform(value: any, {metatype}: ArgumentMetadata) {
        if(!metatype || !this.toValidate(metatype)) {
            return value
        }
       const object = plainToInstance(metatype, value)
       const error = await validate(object)
       if(error.length > 0 ) {
        throw new BadGatewayException
       }
      return value
    }

    private toValidate (metatype : Function) : boolean {
        const types : Function[] = [String, Number, Boolean,Array, Object]
        return !types.includes(metatype)
    }
}
