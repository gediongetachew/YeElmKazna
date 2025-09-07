import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    private readonly Users = [
         {
            userId : 1,
            username : "gedi",
            password : "11223344"
        },
          {
            userId: 2,
            username: "abdu",
            password: "abdush"
        }
    ]

   async findUser(username) {
        return this.Users.find(user => user.username === username)
    }
}
