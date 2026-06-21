import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService, private readonly userService: UserService) {}

    @Post('register')
    register(@Body() registerUserDto: RegisterUserDto) {
        
        return this.authService.registerUser(registerUserDto);
    }

    @Post('login')
    login(@Body() loginDto: LoginUserDto) {      
        return this.authService.loginUser(loginDto);
    }

    @UseGuards(AuthGuard)
    @Get('profile')
    getProfile(@Request() request: Request) {  
        const userId = request['user']?.sub;

        const user = this.userService.getUserById(userId);
        return user;
    }
}
