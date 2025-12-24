import { Injectable } from '@nestjs/common';
import * as Minio from 'minio';
import { ConfigService } from '@nestjs/config';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MinioService {
  private readonly minioClient: Minio.Client;

  private readonly minioEndpoint: string;

  private readonly minioPort: number;

  private readonly minioAccessKey: string;

  private readonly minioSecretKey: string;

  private readonly minioProtocol: string;

  constructor(private readonly configService: ConfigService) {
    this.minioEndpoint = this.configService.get<string>('MINIO_ENDPOINT');
    this.minioPort = this.configService.get<number>('MINIO_PORT');
    this.minioAccessKey = this.configService.get<string>('MINIO_ACCESS_KEY');
    this.minioSecretKey = this.configService.get<string>('MINIO_SECRET_KEY');
    this.minioProtocol = this.configService.get<string>('MINIO_PROTOCOL');

    this.minioClient = new Minio.Client({
      endPoint: this.minioEndpoint,
      port: this.minioPort,
      accessKey: this.minioAccessKey,
      secretKey: this.minioSecretKey,
      useSSL: false,
    });
  }

  async uploadFile(
    bucketName: string,
    fileBuffer: Buffer,
    fileName: string,
    mimeType: string,
  ): Promise<string> {
    const uniqueFileName = `${uuidv4()}-${fileName}`;

    await this.minioClient.putObject(
      bucketName,
      uniqueFileName,
      fileBuffer,
      fileBuffer.length,
      { 'Content-Type': mimeType },
    );

    const fileUrl = `${this.minioProtocol}://${this.minioEndpoint}:${this.minioPort}/${bucketName}/${uniqueFileName}`;
    return fileUrl;
  }

  async deleteFile(bucketName: string, fileName: string): Promise<void> {
    await this.minioClient.removeObject(bucketName, fileName);
  }
}
