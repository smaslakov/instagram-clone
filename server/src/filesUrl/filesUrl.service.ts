import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MinioService } from '../minio/minio.service';
import { FilesUrlEntity } from './filesUrl.model';
import { FileType } from '../enums/postMediaTypeEnum';
import { PostEntity } from '../posts/posts.model';

@Injectable()
export class FilesUrlService {
  constructor(
    private readonly minioService: MinioService,
    private readonly configService: ConfigService,
    @InjectRepository(FilesUrlEntity)
    private readonly filesUrlRepository: Repository<FilesUrlEntity>,
  ) {}

  async createFileUrl(file: Express.Multer.File, post: PostEntity) {
    const MINIO_BUCKET_NAME =
      this.configService.get<string>('MINIO_BUCKET_NAME');

    const mediaURL = await this.minioService.uploadFile(
      MINIO_BUCKET_NAME,
      file.buffer,
      file.originalname,
      file.mimetype,
    );

    const fileUrlEntity = new FilesUrlEntity();
    fileUrlEntity.fileUrl = mediaURL;
    fileUrlEntity.fileType = file.mimetype.includes('image')
      ? FileType.IMAGE
      : FileType.VIDEO;
    fileUrlEntity.post = post;

    return fileUrlEntity;
  }

  async deleteFilesByPostId(postId: string): Promise<void> {
    const MINIO_BUCKET_NAME =
      this.configService.get<string>('MINIO_BUCKET_NAME');
    const files = await this.filesUrlRepository.find({
      where: { post: { id: postId } },
    });

    if (!files || files.length === 0) {
      throw new BadRequestException(
        `No files found for post with id ${postId}`,
      );
    }

    for (const file of files) {
      try {
        const fileName = file.fileUrl.split('/').pop();

        if (fileName) {
          // eslint-disable-next-line no-await-in-loop
          await this.minioService.deleteFile(MINIO_BUCKET_NAME, fileName);
        }
      } catch (error) {
        throw new BadRequestException(
          `Failed to delete file from MinIO: ${error.message}`,
        );
      }
    }

    await this.filesUrlRepository.delete({ post: { id: postId } });
  }
}
