import { Module } from '@nestjs/common';
import { AutController } from './aut.controller';
import { AutService } from './aut.service';
import { UsersModule } from 'src/users/users.module';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { jwtConstants } from './constants';

@Module({
  controllers: [AutController],
  providers: [AutService],
  imports: [UsersModule, JwtModule.register({
    global: true,
    secret: jwtConstants.secret,
    signOptions: {expiresIn: '120s'}
  })],

})
export class AutModule {}
