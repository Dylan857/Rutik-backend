import { RouteStop } from '../route_stop.entity';
import { CreateRoute_stopDto } from '../../infrastructure/api/dto/create-route_stop.dto';
import { UpdateRoute_stopDto } from '../../infrastructure/api/dto/update-route_stop.dto';

export interface IRoute_stopRepository {
  findAll(): Promise<RouteStop[]>;
  findById(id: string): Promise<RouteStop>;
  create(route_stop: CreateRoute_stopDto): Promise<void>;
  update(id: string, route_stop: UpdateRoute_stopDto): Promise<void>;
  delete(id: string): Promise<void>;
}
