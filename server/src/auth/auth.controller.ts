import {
  Body,
  Controller,
  Post,
  Res,
  Req,
  HttpCode,
  HttpStatus,
  UnauthorizedException,
  UseGuards,
  Get,
} from '@nestjs/common';
import { Response, Request } from 'express';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/createUserDto';
import { LoginDto } from './dto/loginDto';
import { Public } from '../customDecorators/public.decorator';
import { FacebookAuthResponse } from './types/facebookResponse';

@ApiTags('Auth')
@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Post('sign-up')
  @ApiOperation({ summary: 'User registration' })
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'The user has been successfully created.',
  })
  @ApiBody({ type: CreateUserDto })
  async signUp(@Body() userData: CreateUserDto) {
    return this.authService.signUp(userData);
  }

  @Post('sign-in')
  @ApiOperation({ summary: 'User login' })
  @HttpCode(HttpStatus.OK)
  @ApiCreatedResponse({
    description: 'The user has been successfully logged in.',
  })
  @ApiBody({ type: LoginDto })
  async login(@Res() res: Response, @Body() loginData: LoginDto) {
    const tokens = await this.authService.signIn(loginData);

    res.cookie('accessToken', tokens.accessToken, { httpOnly: true });
    res.cookie('refreshToken', tokens.refreshToken, { httpOnly: true });

    return res.json();
  }

  @Post('sign-out')
  @ApiOperation({ summary: 'User logout' })
  @HttpCode(HttpStatus.OK)
  async logout(@Res() res: Response, @Req() req: Request) {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token found');
    }
    await this.authService.signOut(refreshToken);

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');

    return res.json();
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token' })
  @HttpCode(HttpStatus.OK)
  async refresh(@Res() res: Response, @Req() req: Request) {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token found');
    }

    const newAccessToken = await this.authService.refreshToken(refreshToken);
    res.cookie('accessToken', newAccessToken, { httpOnly: true });
    res.cookie('refreshToken', refreshToken, { httpOnly: true });

    return res.json();
  }

  @Post('validate-access')
  @ApiOperation({ summary: 'Validate access token' })
  @HttpCode(HttpStatus.OK)
  async validateAccessToken(@Res() res: Response, @Req() req: Request) {
    const { accessToken, refreshToken } = req.cookies;

    if (!accessToken || !refreshToken) {
      throw new UnauthorizedException('No refresh or access token found');
    }

    await this.authService.validateAccessToken(accessToken, refreshToken);

    return res.json();
  }

  @Get('/facebook')
  @UseGuards(AuthGuard('facebook'))
  async facebookLogin() {}

  @Get('/facebook/redirect')
  @UseGuards(AuthGuard('facebook'))
  async facebookLoginRedirect(@Req() req: Request, @Res() res: Response) {
    try {
      const tokens = await this.authService.facebookLoginRedirect(
        req.user as FacebookAuthResponse,
      );

      const { accessToken, refreshToken } = tokens;

      res.cookie('accessToken', accessToken, {
        httpOnly: true,
      });

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
      });

      res.redirect(this.configService.get<string>('FRONTEND_URL'));
    } catch (error) {
      console.error('Error during Facebook login:', error);

      res.redirect(
        `${this.configService.get<string>('FRONTEND_URL')}/error?message=${encodeURIComponent('Authentication failed')}`,
      );
    }
  }
}
