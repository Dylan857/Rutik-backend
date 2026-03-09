import { Injectable } from '@nestjs/common';
import { UserService } from 'src/services/core/user/application/user.service';
import { LoginDto } from '../infrastructure/api/dto/login.dto';
import * as bcrypt from 'bcrypt';
import { User } from 'src/services/core/user/domain/user.entity';
import { ApiResponse } from 'src/shared/response/api-response';
import { JwtService } from '@nestjs/jwt';
import { CustomException } from 'src/shared/exceptions/custom-exception';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<ApiResponse> {
    const { email, password } = loginDto;

    const user = await this.userService.findByEmail(email);
    if (!user.data) {
      throw new CustomException('Invalid email or password');
    }

    const isPasswordValid = await this.validatePassword(
      password,
      user.data.password,
    );
    if (!isPasswordValid) {
      throw new CustomException('Invalid email or password');
    }

    const { accessToken, refreshToken } = await this.generateToken(user.data);

    return new ApiResponse(200, {
      accessToken,
      refreshToken,
      user: {
        id: user.data.id,
        name: user.data.firstName + ' ' + user.data.lastName,
        email: user.data.email,
        role: user.data.role.name,
        client: user.data.client.name,
        typeIdentification: user.data.typeIdentification.name,
      },
    });
  }

  async refreshToken(token: string): Promise<ApiResponse> {
    try {
      const decoded = this.jwtService.verify(token);
      const user = await this.userService.findById(decoded.sub);
      if (!user.data) {
        throw new CustomException('User not found');
      }

      const { accessToken } = await this.generateToken(user.data);
      return new ApiResponse(200, {
        accessToken,
        user: {
          id: user.data.id,
          name: user.data.firstName + ' ' + user.data.lastName,
          email: user.data.email,
          role: user.data.role.name,
          client: user.data.client.name,
          typeIdentification: user.data.typeIdentification.name,
        },
      });
    } catch (error) {
      console.log(error);
      throw new CustomException('Invalid refresh token', 401);
    }
  }

  private async validatePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  private async generateToken(
    user: User,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const payload = {
      sub: user.id,
      clientId: user.client.id,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
    };
  }
}
