import { Controller, Post, Body, Get} from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get()
  getAuthInfo() {
    return 'Auth service is live';
}

  @Post('login')
  async login(@Body() body: { username: string; password: string }) {
    const user = await this.authService.validateUser(body.username, body.password);
    if (!user) {
      return { error: 'Invalid credentials' };
    }
    const token = this.authService.login(user);
    return { access_token: token };
    //return { access_token: this.authService.login(user) };
  }
}