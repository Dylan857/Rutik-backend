import { TypeIdentification } from '../type_identification.entity';
import { CreateTypeIdentificationDto } from '../../infrastructure/api/dto/create-type_identification.dto';
import { UpdateTypeIdentificationDto } from '../../infrastructure/api/dto/update-type_identification.dto';

export interface ITypeIdentificationRepository {
    findAll(): Promise<TypeIdentification[]>;
    findById(id: string): Promise<TypeIdentification>;
    create(typeIdentification: CreateTypeIdentificationDto): Promise<void>;
    update(id: string, typeIdentification: UpdateTypeIdentificationDto): Promise<void>;
    delete(id: string): Promise<void>;
}