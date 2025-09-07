import { IsInt, IsString } from "class-validator"

export class UpdateCatDto {
    @IsString()
    breed: string

    @IsString()
    color:string

    @IsInt()
    cutnessRating: number
}