import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import { RouteService } from '../../../application/route.service';
import { CreateRouteDto } from '../dto/create-route.dto';
import { UpdateRouteDto } from '../dto/update-route.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('route')
export class RouteController {
    constructor(private readonly routeService: RouteService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.routeService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.routeService.findById(id);
    }

    @Post()
    async create(@Body() route: CreateRouteDto): Promise<ApiResponse> {
        return await this.routeService.create(route);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() route: UpdateRouteDto): Promise<ApiResponse> {
        return await this.routeService.update(id, route);
    }
}