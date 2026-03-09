import { Inject, Injectable } from '@nestjs/common';
import { ISchoolRepository } from '../domain/interface/school.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateSchoolDto } from '../infrastructure/api/dto/create-school.dto';
import { UpdateSchoolDto } from '../infrastructure/api/dto/update-school.dto';
import slugify from 'slugify';

@Injectable()
export class SchoolService {
  constructor(
    @Inject('SCHOOLREPOSITORY')
    private readonly schoolRepository: ISchoolRepository,
  ) {}

  async findAll(): Promise<ApiResponse> {
    const schools = await this.schoolRepository.findAll();
    return new ApiResponse(200, schools);
  }

  async findById(id: string): Promise<ApiResponse> {
    const school = await this.schoolRepository.findById(id);
    return new ApiResponse(200, school);
  }

  async findBySlug(slug: string): Promise<ApiResponse> {
    const school = await this.schoolRepository.findBySlug(slug);
    return new ApiResponse(200, school);
  }

  async create(school: CreateSchoolDto): Promise<ApiResponse> {
    const slug = slugify(school.name, { lower: true });
    await this.validateName(slug);

    const createdSchool = await this.schoolRepository.create({
      ...school,
      slug,
    });

    return new ApiResponse(201, createdSchool);
  }

  async update(id: string, school: UpdateSchoolDto): Promise<ApiResponse> {
    const existingSchool = await this.schoolRepository.findById(id);
    if (!existingSchool) {
      throw new CustomException('School not found', 404);
    }

    const updatedSchool = await this.schoolRepository.update(id, school);
    return new ApiResponse(200, updatedSchool);
  }

  async updateImageUrl(id: string, imageUrl: string): Promise<ApiResponse> {
    const existingSchool = await this.schoolRepository.findById(id);
    if (!existingSchool) {
      throw new CustomException('School not found', 404);
    }

    await this.schoolRepository.updateImageUrl(id, imageUrl);
    return new ApiResponse(200, await this.schoolRepository.findById(id));
  }

  async delete(id: string): Promise<ApiResponse> {
    const existingSchool = await this.schoolRepository.findById(id);
    if (!existingSchool) {
      throw new CustomException('School not found', 404);
    }

    await this.schoolRepository.delete(id);
    return new ApiResponse(200);
  }

  private async validateName(slug: string): Promise<void> {
    const school = await this.findBySlug(slug);
    if (school.data) {
      throw new CustomException('School already exists');
    }
  }
}
