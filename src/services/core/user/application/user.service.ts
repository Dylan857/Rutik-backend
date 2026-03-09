import { Inject, Injectable, Type } from '@nestjs/common';
import { IUserRepository } from '../domain/interface/user.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateUserDto } from '../infrastructure/api/dto/create-user.dto';
import { UpdateUserDto } from '../infrastructure/api/dto/update-user.dto';
import { RoleService } from '../../role/application/role.service';
import { ClientService } from '../../client/application/client.service';
import { TypeIdentificationService } from '../../type_identification/application/type_identification.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @Inject('USERREPOSITORY') private readonly userRepository: IUserRepository,
    private readonly roleService: RoleService,
    private readonly clientService: ClientService,
    private readonly typeIdentificationService: TypeIdentificationService,
  ) {}

  async findAll(roleId?: number): Promise<ApiResponse> {
    const users = await this.userRepository.findAll(roleId);
    return new ApiResponse(200, users);
  }

  async findById(id: string): Promise<ApiResponse> {
    const user = await this.userRepository.findById(id);
    return new ApiResponse(200, user);
  }

  async findByEmail(email: string): Promise<ApiResponse> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new CustomException('User not found', 404);
    }
    return new ApiResponse(200, user);
  }

  async create(user: CreateUserDto): Promise<ApiResponse> {
    const { email, roleId, clientId, typeIdentificationId } = user;
    console.log('user', user);

    await this.validateEmail(email);
    await this.validateRole(roleId);
    await this.validateClient(clientId);
    await this.validateTypeIdentification(typeIdentificationId);

    const passwordHash = bcrypt.hashSync(user.password, 10);

    await this.userRepository.create({
      ...user,
      password: passwordHash,
    });
    return new ApiResponse(200, 'User created successfully');
  }

  async update(id: string, user: UpdateUserDto): Promise<ApiResponse> {
    throw new CustomException('User not found', 404);
  }

  private async validateEmail(email: string): Promise<void> {
    const user = await this.userRepository.findByEmail(email);
    if (user) {
      throw new CustomException('Email already exists', 400);
    }
  }

  private async validateRole(roleId: number): Promise<void> {
    const role = await this.roleService.findById(roleId);
    if (!role.data) {
      throw new CustomException('Role not found', 404);
    }
  }

  private async validateClient(clientId: string): Promise<void> {
    const client = await this.clientService.findById(clientId);
    if (!client.data) {
      throw new CustomException('Client not found', 404);
    }
  }

  private async validateTypeIdentification(
    typeIdentificationId: string,
  ): Promise<void> {
    const typeIdentification =
      await this.typeIdentificationService.findById(typeIdentificationId);
    if (!typeIdentification.data) {
      throw new CustomException('Type Identification not found', 404);
    }
  }
}
