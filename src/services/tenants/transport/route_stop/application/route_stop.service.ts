import { Inject, Injectable } from '@nestjs/common';
import { IRoute_stopRepository } from '../domain/interface/route_stop.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateRoute_stopDto } from '../infrastructure/api/dto/create-route_stop.dto';
import { UpdateRoute_stopDto } from '../infrastructure/api/dto/update-route_stop.dto';

@Injectable()
export class Route_stopService {
    constructor(@Inject('ROUTE_STOPREPOSITORY') private readonly route_stopRepository: IRoute_stopRepository) {}

    async findAll(): Promise<ApiResponse> {
        const route_stops = await this.route_stopRepository.findAll()
        return new ApiResponse(200, route_stops)
    }

    async findById(id: string): Promise<ApiResponse> {
        const route_stop = await this.route_stopRepository.findById(id)
        return new ApiResponse(200, route_stop)
    }

    async create(route_stop: CreateRoute_stopDto): Promise<ApiResponse> {
        await this.route_stopRepository.create(route_stop)
        return new ApiResponse(200, 'Route_stop created successfully')
    }

    async update(id: string, route_stop: UpdateRoute_stopDto): Promise<ApiResponse> {
        throw new CustomException('Route_stop not found', 404)
    }
}