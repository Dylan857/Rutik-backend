import { Inject, Injectable } from '@nestjs/common';
import { IRoleRepository } from '../domain/interface/role.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateRoleDto } from '../infrastructure/api/dto/create-role.dto';
import { UpdateRoleDto } from '../infrastructure/api/dto/update-role.dto';

@Injectable()
export class RoleService {
    constructor(@Inject('ROLEREPOSITORY') private readonly roleRepository: IRoleRepository) {}

    async findAll(): Promise<ApiResponse> {
        const roles = await this.roleRepository.findAll()
        return new ApiResponse(200, roles)
    }

    async findById(id: number): Promise<ApiResponse> {
        const role = await this.roleRepository.findById(id)
        return new ApiResponse(200, role)
    }

    async create(role: CreateRoleDto): Promise<ApiResponse> {
        await this.roleRepository.create(role)
        return new ApiResponse(200, 'Role created successfully')
    }

    async update(id: number, role: UpdateRoleDto): Promise<ApiResponse> {
        throw new CustomException('Role not found', 404)
    }
}