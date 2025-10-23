import { Body, Controller, Param, ParseIntPipe, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import type { Response } from "express"
import { CookieGetter } from '../common/decorators/cookie-getter.decorat';
import { CreateAdminDto } from '../admin/dto/create-admin.dto';

@Controller('adminauth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post("register")
  register(@Body() createAdminDto: CreateAdminDto) {
    return this.authService.register(createAdminDto)
  }

  @Post("login")
  login(@Body() loginUserDto: LoginDto, @Res({ passthrough: true }) res: Response) {
    return this.authService.login(loginUserDto, res)
  }

  @Post("logout")
  logout(
    @CookieGetter("refreshToken") refreshToken: string,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.authService.logout(refreshToken, res);
  }

  @Post(":id/refresh")
  refresh(
    @Param("id", ParseIntPipe) id: number,
    @CookieGetter("refreshToken") refreshToken: string,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.authService.refreshToken(id, refreshToken, res);
  }
}
