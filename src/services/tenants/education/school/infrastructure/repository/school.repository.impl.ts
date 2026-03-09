import { Injectable } from '@nestjs/common';
import { ISchoolRepository } from '../../domain/interface/school.repository';
import { School } from '../../domain/school.entity';
import { CreateSchoolDto } from '../api/dto/create-school.dto';
import { UpdateSchoolDto } from '../api/dto/update-school.dto';
import { TenantContext } from 'src/shared/tenants/tenant-context';

@Injectable()
export class SchoolRepositoryImpl implements ISchoolRepository {
  constructor() {}

  async findAll(): Promise<School[]> {
    const repo = TenantContext.getDataSource().getRepository(School);
    return await repo.find({
      where: { isActive: true },
    });
  }

  async findById(id: string): Promise<School | null> {
    const repo = TenantContext.getDataSource().getRepository(School);
    return await repo.findOne({
      where: { id, isActive: true },
    });
  }

  async findBySlug(slug: string): Promise<School | null> {
    const repo = TenantContext.getDataSource().getRepository(School);
    return await repo.findOne({
      where: { slug, isActive: true },
    });
  }

  async create(school: CreateSchoolDto): Promise<School> {
    const repo = TenantContext.getDataSource().getRepository(School);
    const newSchool = await repo.create(school);
    return await repo.save(newSchool);
  }

  async update(id: string, school: UpdateSchoolDto): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(School);
    await repo.update(id, school);
  }

  async updateImageUrl(id: string, imageUrl: string): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(School);
    await repo.update(id, { imageUrl });
  }

  async delete(id: string): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(School);
    await repo.update(id, { isActive: false });
  }
}
