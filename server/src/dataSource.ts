import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as dotenv from 'dotenv';
import { PostEntity } from './posts/posts.model';
import { CommentEntity } from './comments/comments.model';
import { PasswordHistoryEntity } from './passwordHistory/passwordHistory.model';
import { UserEntity } from './users/users.model';
import { ReactionEntity } from './reactions/reactions.model';
import { FilesUrlEntity } from './filesUrl/filesUrl.model';
import { FollowEntity } from './follows/follows.model';

dotenv.config();

const configService = new ConfigService();

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: configService.get<string>('POSTGRES_DATABASE_URL'),
  synchronize: false,
  logging: true,
  entities: [
    PostEntity,
    CommentEntity,
    PasswordHistoryEntity,
    UserEntity,
    ReactionEntity,
    FilesUrlEntity,
    FollowEntity,
  ],
  migrations: [`${__dirname}/migrations/*.ts`],
  migrationsTableName: 'migrations',
});
