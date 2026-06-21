import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterUserDto } from 'src/auth/dto/register-user.dto';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { LoginUserDto } from 'src/auth/dto/login-user.dto';
import bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(registerUserDto: RegisterUserDto) {
        try {
            return await this.userModel.create(registerUserDto);
        } catch(err: unknown) {
            const e = err as { code?: number };
            const DUPLICATE_KEY_CODE = 11000;
            if(e.code === DUPLICATE_KEY_CODE) {
                throw new ConflictException('Email already taken');
            }
            throw new Error('Error while creating user');
        }
    }

    async getUser(loginUserDto: LoginUserDto) {
        let user: UserDocument | null;
        try {
            user = await this.userModel.findOne({ email: loginUserDto.email });
        } catch (err: unknown) {
            throw new Error('Error while fetching user');
        }

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = bcrypt.compareSync(loginUserDto.password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return user;
    }

    async getUserById(userId: string) {
        let user: UserDocument | null;
        try {
            user = await this.userModel.findById(userId, '-password, -__v');
        } catch (err: unknown) {
            throw new Error('Error while fetching user');
        }

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return user;
    }
}
