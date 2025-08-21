import { Role } from '../role.entity';
import { CreateRoleDto } from '../../infrastructure/api/dto/create-role.dto';
import { UpdateRoleDto } from '../../infrastructure/api/dto/update-role.dto';

export interface IRoleRepository {
    findAll(): Promise<Role[]>;
    findById(id: number): Promise<Role | null>;
    create(role: CreateRoleDto): Promise<void>;
    update(id: string, role: UpdateRoleDto): Promise<void>;
    delete(id: string): Promise<void>;
}