import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import { UserService } from '../../../application/user.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.userService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.userService.findById(id);
    }

    @Post()
    async create(@Body() user: CreateUserDto): Promise<ApiResponse> {
        return await this.userService.create(user);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() user: UpdateUserDto): Promise<ApiResponse> {
        return await this.userService.update(id, user);
    }
}