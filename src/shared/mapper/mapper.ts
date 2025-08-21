import { plainToInstance } from 'class-transformer';

export class GenericMapper {
  static map<T>(data: any, dto: new () => T): T {
    return plainToInstance(dto, data, { excludeExtraneousValues: false });
  }

  static mapArray<T>(data: any[], dto: new () => T): T[] {
    return plainToInstance(dto, data, { excludeExtraneousValues: false });
  }
}
