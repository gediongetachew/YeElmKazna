import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class ParseIntPipe implements PipeTransform<any> {
    transform(value: any, metadata: ArgumentMetadata) {
        const Value = parseInt(value);
        return Value;
    }
}