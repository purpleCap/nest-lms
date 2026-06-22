import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateCourseDto {

    @IsString()
    name: string;

    @IsString()
    description: string;

    @IsString()
    level: string;

    @IsNotEmpty()
    @IsNumber()
    price: number;

    constructor(name: string, description: string, level: string, price: number) {
        this.name = name;
        this.description = description;
        this.level = level;
        this.price = price;
    }
}
