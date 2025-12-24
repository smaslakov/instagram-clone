import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FilesUrlService } from './filesUrl.service';
import { FilesUrlEntity } from './filesUrl.model';

@Module({
  imports: [TypeOrmModule.forFeature([FilesUrlEntity])],
  providers: [FilesUrlService],
  exports: [FilesUrlService],
})
export class FilesUrlModule {}
