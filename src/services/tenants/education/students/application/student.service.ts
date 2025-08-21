import { Inject, Injectable } from '@nestjs/common';
import { IStudentsRepository } from '../domain/interface/student.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateStudentsDto } from '../infrastructure/api/dto/create-student.dto';
import { UpdateStudentsDto } from '../infrastructure/api/dto/update-student.dto';
import { SchoolService } from '../../school/application/school.service';
import { GoogleMapService } from 'src/shared/google-map/google-map.service';

@Injectable()
export class StudentsService {
  constructor(
    @Inject('STUDENTSREPOSITORY')
    private readonly studentsRepository: IStudentsRepository,
    private readonly schoolService: SchoolService,
    private readonly googleMapService: GoogleMapService,
  ) {}

  async findAll(): Promise<ApiResponse> {
    const students = await this.studentsRepository.findAll();
    return new ApiResponse(200, students);
  }

  async findById(id: string): Promise<ApiResponse> {
    const student = await this.studentsRepository.findById(id);
    return new ApiResponse(200, student);
  }

  async create(student: CreateStudentsDto): Promise<ApiResponse> {
    await this.validateSchool(student.schoolId);
    const { lat, lng } = await this.findCoordinates(
      student.address,
      student.neighborhood,
    );
    await this.studentsRepository.create({
      ...student,
      latitude: lat,
      longitude: lng,
    });
    return new ApiResponse(200, 'Students created successfully');
  }

  async update(id: string, student: UpdateStudentsDto): Promise<ApiResponse> {
    throw new CustomException('Students not found', 404);
  }

  private async validateSchool(schoolId: string): Promise<void> {
    const school = await this.schoolService.findById(schoolId);
    if (!school.data) {
      throw new CustomException('School not found');
    }
  }

  private async findCoordinates(
    address: string,
    neighborhood: string,
  ): Promise<{ lat: number; lng: number }> {
    const fullAddress = `${address}, ${neighborhood}, Barranquilla, Colombia`;
    return await this.googleMapService.getLatLngFromAddress(fullAddress);
  }
}
