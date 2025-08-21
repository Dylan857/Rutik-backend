import { Injectable } from '@nestjs/common';
import { ITypeIdentificationRepository } from '../../domain/interface/type_identification.repository';
import { TypeIdentification } from '../../domain/type_identification.entity';
import { CreateTypeIdentificationDto } from '../api/dto/create-type_identification.dto';
import { UpdateTypeIdentificationDto } from '../api/dto/update-type_identification.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';


@Injectable()
export class TypeIdentificationRepositoryImpl implements ITypeIdentificationRepository {
     constructor(@InjectRepository(TypeIdentification) private readonly repository: Repository<TypeIdentification>) {}

    async findAll(): Promise<TypeIdentification[]> {
        return await this.repository.find();
    }

    async findById(id: string): Promise<TypeIdentification> {
        const typeIdentification = await this.repository.findOne({ where: { id } });
        if (!typeIdentification) {
            throw new Error('Type Identification not found');
        }
        return typeIdentification;
    }

    async create(type_identification: CreateTypeIdentificationDto): Promise<void> {
        const newTypeIdentification = this.repository.create(type_identification);
        await this.repository.save(newTypeIdentification);
    }

    async update(id: string, type_identification: UpdateTypeIdentificationDto): Promise<void> {
        const existingTypeIdentification = await this.repository.findOne({ where: { id } });
        if (!existingTypeIdentification) {
            throw new Error('Type Identification not found');
        }
        await this.repository.update(id, type_identification);
    }

    async delete(id: string): Promise<void> {
    }
}