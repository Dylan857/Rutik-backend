import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import { RoleService } from '../../../application/role.service';
import { CreateRoleDto } from '../dto/create-role.dto';
import { UpdateRoleDto } from '../dto/update-role.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('role')
export class RoleController {
    constructor(private readonly roleService: RoleService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.roleService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: number): Promise<ApiResponse> {
        return await this.roleService.findById(id);
    }

    @Post()
    async create(@Body() role: CreateRoleDto): Promise<ApiResponse> {
        return await this.roleService.create(role);
    }

    @Put(':id')
    async update(@Param('id') id: number, @Body() role: UpdateRoleDto): Promise<ApiResponse> {
        return await this.roleService.update(id, role);
    }
}