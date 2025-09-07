import {
  PipeTransform,
  ArgumentMetadata,
  Injectable,
  BadRequestException,
} from '@nestjs/common';

Injectable();
export class CreateCatDtoPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (!value || typeof value !== 'object') {
      throw new BadRequestException('Invalid request body');
    }
    value.breed = value.breed ? value.breed.toUpperCase() : value.breed;
    value.color = value.color ? value.color.trim() : value.color;

    if (value.cutnessRating !== undefined) {
      const parsedInt = parseInt(value.cutnessRating, 10);

      if (isNaN(parsedInt)) {
        throw new BadRequestException('cutness rating must be a valid number');
      }
      value.cutnessRating = parsedInt;
    } else {
      value.cutnessRating = 5;
    }

    return value;
  }
}
