import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AutService {
    constructor(readonly usersService: UsersService, readonly jwtService: JwtService){}
    

    async signIn(username: string, pass: string): Promise<{access_token: string}>{
        const user = await this.usersService.findUser(username);
        if(user.password !== pass) throw new UnauthorizedException();

        const payload = { sub :user.userId, username: user.username }
        return {access_token: await this.jwtService.signAsync(payload)}

  
    }
     
}
