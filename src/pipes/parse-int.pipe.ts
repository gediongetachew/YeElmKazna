import { PipeTransform, Injectable, ArgumentMetadata } from "@nestjs/common";

@Injectable()
export class ParseIntPipe implements PipeTransform {
    transform(value:string, metadata: ArgumentMetadata) {
      const val = parseInt(value)
      return val
    }
} 