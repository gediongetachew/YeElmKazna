import { PartialType } from '@nestjs/mapped-types';
import { CreateNDto } from './create-n.dto';

export class UpdateNDto extends PartialType(CreateNDto) {}
