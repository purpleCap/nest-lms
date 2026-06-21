import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from './dto/register-user.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService, private readonly jwtService: JwtService) {}
    /**
     * check if user exist.
     * hash the password.
     * registers a new user.
     * generate a jwt token for the user.
     * @returns An object containing a success message along with token.
     */
    async registerUser(registerUserDto: RegisterUserDto) {
        const saltRound = 10;
        const hash = await bcrypt.hash(registerUserDto.password, saltRound);
        const user = await this.userService.createUser({
            ...registerUserDto,
            password: hash
        });

        const payload = { sub: user._id };
        const token = await this.jwtService.signAsync(payload);

        return { ...user.toObject(), access_token: token };
    }

    async loginUser(loginUserDto: LoginUserDto) {
        const user = await this.userService.getUser(loginUserDto);

        const payload = { sub: user._id };
        const token = await this.jwtService.signAsync(payload);
        return { ...user.toObject(), access_token: token };
    }
}
