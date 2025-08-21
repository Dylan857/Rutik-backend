import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import { Route_stopService } from '../../../application/route_stop.service';
import { CreateRoute_stopDto } from '../dto/create-route_stop.dto';
import { UpdateRoute_stopDto } from '../dto/update-route_stop.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('route_stop')
export class Route_stopController {
    constructor(private readonly route_stopService: Route_stopService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.route_stopService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.route_stopService.findById(id);
    }

    @Post()
    async create(@Body() route_stop: CreateRoute_stopDto): Promise<ApiResponse> {
        return await this.route_stopService.create(route_stop);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() route_stop: UpdateRoute_stopDto): Promise<ApiResponse> {
        return await this.route_stopService.update(id, route_stop);
    }
}