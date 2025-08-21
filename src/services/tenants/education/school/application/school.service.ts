import { Inject, Injectable } from '@nestjs/common';
import { ISchoolRepository } from '../domain/interface/school.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateSchoolDto } from '../infrastructure/api/dto/create-school.dto';
import { UpdateSchoolDto } from '../infrastructure/api/dto/update-school.dto';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import slugify from 'slugify';

@Injectable()
export class SchoolService {
  constructor(
    @Inject('SCHOOLREPOSITORY')
    private readonly schoolRepository: ISchoolRepository,
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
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

    const fullAddress = `${school.address}, ${school.neighborhood}, Barranquilla, Colombia`;
    const coordinates = await this.getLatLngFromAddress(fullAddress);

    await this.schoolRepository.create({
      ...school,
      latitude: coordinates.lat,
      longitude: coordinates.lng,
      slug: slug,
    });
    return new ApiResponse(200, 'School created successfully');
  }

  async update(id: string, school: UpdateSchoolDto): Promise<ApiResponse> {
    throw new CustomException('School not found', 404);
  }

  private async getLatLngFromAddress(
    address: string,
  ): Promise<{ lat: number; lng: number }> {
    const url = this.configService.get<string>('GOOGLE_API_MAP_URL') as string;
    const response$ = this.httpService.get(url, {
      params: {
        address,
        key: this.configService.get<string>('GOOGLE_API_MAP_KEY'),
      },
    });

    const response = await lastValueFrom(response$);

    if (!response.data.results || response.data.results.length === 0) {
      throw new CustomException('No results found for the provided address');
    }

    const location = response.data.results[0]?.geometry?.location;

    return {
      lat: location.lat,
      lng: location.lng,
    };
  }

  private async validateName(slug: string): Promise<void> {
    const school = await this.findBySlug(slug);
    if (school.data) {
      throw new CustomException('School already exists');
    }
  }
}
