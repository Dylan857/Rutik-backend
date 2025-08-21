import { Injectable } from '@nestjs/common';
import { IRoleRepository } from '../../domain/interface/role.repository';
import { Role } from '../../domain/role.entity';
import { CreateRoleDto } from '../api/dto/create-role.dto';
import { UpdateRoleDto } from '../api/dto/update-role.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomException } from 'src/shared/exceptions/custom-exception';

@Injectable()
export class RoleRepositoryImpl implements IRoleRepository {
  constructor(
    @InjectRepository(Role) private readonly repository: Repository<Role>,
  ) {}

  async findAll(): Promise<Role[]> {
    return this.repository
      .createQueryBuilder('role')
      .where('role.active = :active', { active: true })
      .getMany();
  }

  async findById(id: number): Promise<Role | null> {
    return await this.repository
      .createQueryBuilder('role')
      .where('role.id = :id', { id })
      .andWhere('role.active = :active', { active: true })
      .getOne();
  }

  async create(roleDto: CreateRoleDto): Promise<void> {
    const { name } = roleDto;
    await this.validateRoleByName(name);
    const role = this.repository.create(roleDto);

    await this.repository.save(role);
  }

  async update(id: string, role: UpdateRoleDto): Promise<void> {
    await this.repository.update(id, role);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async findByName(name: string): Promise<Role | null> {
    return await this.repository
      .createQueryBuilder('role')
      .where('role.name = :name', { name })
      .getOne();
  }

  private async validateRoleByName(name: string): Promise<void> {
    const role = await this.findByName(name);
    if (role) {
      throw new CustomException('Role already exists', 400);
    }
  }
}
