import { Injectable } from '@nestjs/common';
import { IUserRepository } from '../../domain/interface/user.repository';
import { User } from '../../domain/user.entity';
import { CreateUserDto } from '../api/dto/create-user.dto';
import { UpdateUserDto } from '../api/dto/update-user.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserRepositoryImpl implements IUserRepository {
  constructor(
    @InjectRepository(User) private readonly repository: Repository<User>,
  ) {}

  async findAll(roleId?: number): Promise<User[]> {
    const where = {
      isActive: true,
    };

    if (roleId) {
      where['role'] = { id: roleId };
    }

    return this.repository.find({
      where,
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.repository
      .createQueryBuilder('user')
      .innerJoin('user.client', 'client')
      .innerJoin('user.typeIdentification', 'typeIdentification')
      .innerJoin('user.role', 'role')
      .select([
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.email',
        'user.phone',
        'user.documentNumber',
        'role.id',
        'role.name',
        'client.id',
        'client.name',
        'typeIdentification.id',
        'typeIdentification.name',
        'typeIdentification.abbreviation',
        'user.createdAt',
      ])
      .where('user.id = :id', { id })
      .andWhere('user.isActive = :active', { active: true })
      .getOne();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repository
      .createQueryBuilder('user')
      .innerJoin('user.client', 'client')
      .innerJoin('user.typeIdentification', 'typeIdentification')
      .innerJoin('user.role', 'role')
      .select([
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.email',
        'user.phone',
        'user.password',
        'role.id',
        'role.name',
        'client.id',
        'client.name',
        'typeIdentification.id',
        'typeIdentification.name',
        'typeIdentification.abbreviation',
        'user.createdAt',
      ])
      .where('user.email = :email', { email })
      .andWhere('user.isActive = :active', { active: true })
      .getOne();
  }

  async create(user: CreateUserDto): Promise<void> {
    const newUser = this.repository.create({
      ...user,
      role: { id: user.roleId },
      client: { id: user.clientId },
      typeIdentification: { id: user.typeIdentificationId },
    });
    await this.repository.save(newUser);
  }

  async update(id: string, user: UpdateUserDto): Promise<void> {}

  async delete(id: string): Promise<void> {}
}
