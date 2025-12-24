import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { PostsModule } from './posts/posts.module';
import { PostEntity } from './posts/posts.model';
import { validationSchema } from './config/validation';
import { CommentEntity } from './comments/comments.model';
import { PasswordHistoryEntity } from './passwordHistory/passwordHistory.model';
import { UserEntity } from './users/users.model';
import { ReactionEntity } from './reactions/reactions.model';
import { AuthModule } from './auth/auth.module';
import { CommentsModule } from './comments/comments.module';
import { UsersModule } from './users/users.module';
import { AuthGuard } from './guards/auth.guard';
import { MinioModule } from './minio/minio.module';
import { FilesUrlEntity } from './filesUrl/filesUrl.model';
import { FollowsModule } from './follows/follows.module';
import ReactionsModule from './reactions/reactions.module';
import { FollowEntity } from './follows/follows.model';
import { SuggestionsModule } from './suggestions/suggestions.module';

@Module({
  imports: [
    PostsModule,
    CommentsModule,
    UsersModule,
    AuthModule,
    MinioModule,
    ReactionsModule,
    FollowsModule,
    SuggestionsModule,
    ConfigModule.forRoot({
      envFilePath: `.${process.env.NODE_ENV}.env`,
      isGlobal: true,
      validationSchema,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('POSTGRES_DATABASE_URL'),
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
        migrations: [`${__dirname}/../migrations/*.ts`],
        migrationsTableName: 'migrations',
      }),
    }),
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    AuthGuard,
  ],
})
export default class AppModule {}
