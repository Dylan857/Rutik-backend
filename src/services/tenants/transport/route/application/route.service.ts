import { Inject, Injectable } from '@nestjs/common';
import { IRouteRepository } from '../domain/interface/route.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateRouteDto } from '../infrastructure/api/dto/create-route.dto';
import { UpdateRouteDto } from '../infrastructure/api/dto/update-route.dto';

@Injectable()
export class RouteService {
    constructor(@Inject('ROUTEREPOSITORY') private readonly routeRepository: IRouteRepository) {}

    async findAll(): Promise<ApiResponse> {
        const routes = await this.routeRepository.findAll()
        return new ApiResponse(200, routes)
    }

    async findById(id: string): Promise<ApiResponse> {
        const route = await this.routeRepository.findById(id)
        return new ApiResponse(200, route)
    }

    async create(route: CreateRouteDto): Promise<ApiResponse> {
        await this.routeRepository.create(route)
        return new ApiResponse(200, 'Route created successfully')
    }

    async update(id: string, route: UpdateRouteDto): Promise<ApiResponse> {
        throw new CustomException('Route not found', 404)
    }
}