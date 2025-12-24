import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class FileValidationPipe implements PipeTransform {
  transform(value: Express.Multer.File[]): Express.Multer.File[] {
    const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB
    const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'video/mp4'];
    const MAX_FILES_COUNT = 10;

    if (!value || value.length === 0) {
      throw new BadRequestException('At least one file is required');
    }

    if (value.length > MAX_FILES_COUNT) {
      throw new BadRequestException(
        `You can upload up to ${MAX_FILES_COUNT} files`,
      );
    }

    for (const file of value) {
      if (file.size > MAX_FILE_SIZE) {
        throw new BadRequestException('File size exceeds the limit of 20 MB');
      }

      if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
        throw new BadRequestException(
          `Unsupported file type: ${file.mimetype}`,
        );
      }
    }

    return value;
  }
}
