import { Injectable } from '@nestjs/common';
import { IRouteRepository } from '../../domain/interface/route.repository';
import { Route } from '../../domain/route.entity';
import { CreateRouteDto } from '../api/dto/create-route.dto';
import { UpdateRouteDto } from '../api/dto/update-route.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomException } from 'src/shared/exceptions/custom-exception';

@Injectable()
export class RouteRepositoryImpl implements IRouteRepository {
  constructor(
    @InjectRepository(Route) private readonly repository: Repository<Route>,
  ) {}

  async findAll(): Promise<Route[]> {
    throw new CustomException('');
  }

  async findById(id: string): Promise<Route> {
    throw new CustomException('');
  }

  async create(route: CreateRouteDto): Promise<void> {}

  async update(id: string, route: UpdateRouteDto): Promise<void> {}

  async delete(id: string): Promise<void> {}
}
