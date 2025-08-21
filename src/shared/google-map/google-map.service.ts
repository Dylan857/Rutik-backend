import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import { CustomException } from '../exceptions/custom-exception';

@Injectable()
export class GoogleMapService {
  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  async getLatLngFromAddress(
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
}
