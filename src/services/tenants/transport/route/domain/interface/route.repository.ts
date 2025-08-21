import { Route } from '../route.entity';
import { CreateRouteDto } from '../../infrastructure/api/dto/create-route.dto';
import { UpdateRouteDto } from '../../infrastructure/api/dto/update-route.dto';

export interface IRouteRepository {
    findAll(): Promise<Route[]>;
    findById(id: string): Promise<Route>;
    create(route: CreateRouteDto): Promise<void>;
    update(id: string, route: UpdateRouteDto): Promise<void>;
    delete(id: string): Promise<void>;
}