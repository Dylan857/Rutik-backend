import { Inject, Injectable } from '@nestjs/common';
import { ITypeIdentificationRepository } from '../domain/interface/type_identification.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateTypeIdentificationDto } from '../infrastructure/api/dto/create-type_identification.dto';
import { UpdateTypeIdentificationDto } from '../infrastructure/api/dto/update-type_identification.dto';

@Injectable()
export class TypeIdentificationService {
    constructor(@Inject('TYPEIDENTIFICATIONREPOSITORY') private readonly typeIdentificationRepository: ITypeIdentificationRepository) {}

    async findAll(): Promise<ApiResponse> {
        const typeIdentifications = await this.typeIdentificationRepository.findAll()
        return new ApiResponse(200, typeIdentifications)
    }

    async findById(id: string): Promise<ApiResponse> {
        const typeIdentification = await this.typeIdentificationRepository.findById(id)
        return new ApiResponse(200, typeIdentification)
    }

    async create(typeIdentification: CreateTypeIdentificationDto): Promise<ApiResponse> {
        await this.typeIdentificationRepository.create(typeIdentification)
        return new ApiResponse(200, 'Type_identification created successfully')
    }

    async update(id: string, typeIdentification: UpdateTypeIdentificationDto): Promise<ApiResponse> {
        throw new CustomException('Type_identification not found', 404)
    }
}