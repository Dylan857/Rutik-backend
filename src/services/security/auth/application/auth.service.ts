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

    const token = await this.generateToken(user.data);

    return new ApiResponse(200, {
      access_token: token,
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

  private async validatePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  private async generateToken(user: User): Promise<any> {
    const payload = {
      sub: user.id,
      clientId: user.client.id,
    };

    return this.jwtService.sign(payload);
  }
}
