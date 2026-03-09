import { School } from '../school.entity';
import { CreateSchoolDto } from '../../infrastructure/api/dto/create-school.dto';
import { UpdateSchoolDto } from '../../infrastructure/api/dto/update-school.dto';

export interface ISchoolRepository {
    findAll(): Promise<School[]>;
    findById(id: string): Promise<School | null>;
    findBySlug(slug: string): Promise<School | null>;
    create(school: CreateSchoolDto): Promise<School>;
    update(id: string, school: UpdateSchoolDto): Promise<void>;
    updateImageUrl(id: string, imageUrl: string): Promise<void>;
    delete(id: string): Promise<void>;
}