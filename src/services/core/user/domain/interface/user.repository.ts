import { User } from '../user.entity';
import { CreateUserDto } from '../../infrastructure/api/dto/create-user.dto';
import { UpdateUserDto } from '../../infrastructure/api/dto/update-user.dto';

export interface IUserRepository {
    findAll(roleId?: number): Promise<User[]>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    create(user: CreateUserDto): Promise<void>;
    update(id: string, user: UpdateUserDto): Promise<void>;
    delete(id: string): Promise<void>;
}