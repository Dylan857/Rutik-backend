import { Injectable } from '@nestjs/common';
import { IRoute_stopRepository } from '../../domain/interface/route_stop.repository';
import { RouteStop } from '../../domain/route_stop.entity';
import { CreateRoute_stopDto } from '../api/dto/create-route_stop.dto';
import { UpdateRoute_stopDto } from '../api/dto/update-route_stop.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomException } from 'src/shared/exceptions/custom-exception';

@Injectable()
export class Route_stopRepositoryImpl implements IRoute_stopRepository {
  constructor(
    @InjectRepository(RouteStop)
    private readonly repository: Repository<RouteStop>,
  ) {}

  async findAll(): Promise<RouteStop[]> {
    throw new CustomException('');
  }

  async findById(id: string): Promise<RouteStop> {
    throw new CustomException('');
  }

  async create(route_stop: CreateRoute_stopDto): Promise<void> {}

  async update(id: string, route_stop: UpdateRoute_stopDto): Promise<void> {}

  async delete(id: string): Promise<void> {}
}
