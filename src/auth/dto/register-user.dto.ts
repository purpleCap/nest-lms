import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class RegisterUserDto {
    @IsNotEmpty()
    @IsString()
    fname: string;

    @IsNotEmpty()
    @IsString()
    lname: string;

    @IsEmail()
    email: string;

    @IsNotEmpty()
    password: string;

    constructor(fname: string, lname: string, email: string, password: string) {
        this.fname = fname;
        this.lname = lname;
        this.email = email;
        this.password = password;
    }
}