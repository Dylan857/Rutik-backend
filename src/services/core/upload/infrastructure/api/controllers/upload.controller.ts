import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadImage } from 'src/shared/helpers/cloudinary/cloudinary.helper';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('uploads')
export class UploadController {
  @Post('image')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<ApiResponse> {
    const url = await uploadImage(file, 'school_transport');
    return { statusCode: 200, data: url };
  }
}
