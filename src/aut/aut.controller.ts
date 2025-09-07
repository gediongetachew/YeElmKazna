import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AutService } from './aut.service';
import { UsersService } from 'src/users/users.service';
import { AuthGuard } from 'src/Gurds/auth.guard';

@Controller('aut')
export class AutController {
  constructor(private readonly autService: AutService, private readonly usersService: UsersService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn( @Body() signInDto: Record<string, any>): Promise<{ access_token: string }> {
    return this.autService.signIn(signInDto.username, signInDto.password);
  }
  @UseGuards(AuthGuard)
  @Get('profile')
  findProfile(@Req() req ) {
    return req.user
  }
}
