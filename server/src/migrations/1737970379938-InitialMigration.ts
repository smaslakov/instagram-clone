import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1737970379938 implements MigrationInterface {
  name = 'InitialMigration1737970379938';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."comment_media_type_enum" AS ENUM('image', 'video', 'audio')`,
    );
    await queryRunner.query(
      `CREATE TABLE "Comments" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "content" character varying, "media_type" "public"."comment_media_type_enum", "media_url" character varying, "has_reaction" boolean NOT NULL DEFAULT false, "postId" uuid, "userId" uuid, CONSTRAINT "PK_91e576c94d7d4f888c471fb43de" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."reaction_type_enum" AS ENUM('like', 'love', 'laugh', 'wow', 'sad', 'angry', 'dislike', 'fire', 'clap', 'party', 'heart', 'star', 'thumbs_up', 'thumbs_down', 'celebrate', 'thinking', 'facepalm', 'cool', 'crying', 'scared', 'confused', 'surprised', 'happy', 'tired', 'smile', 'kiss', 'sunglasses', 'shocked', 'nerd', 'broken_heart', 'hug', 'rocket', 'pray', 'peace', 'muscle', 'rainbow', 'unicorn', 'lightbulb', 'checkmark', 'penguin', 'panda', 'cookie', 'donut', 'coffee', 'wine')`,
    );
    await queryRunner.query(
      `CREATE TABLE "Reactions" ("id" SERIAL NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "reaction_type" "public"."reaction_type_enum" NOT NULL, "userId" uuid, "postId" uuid, "commentId" uuid, CONSTRAINT "PK_8e7a9226a42a2a796ce5993a5a2" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "Users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "username" character varying NOT NULL, "bio" character varying, "profile_picture_url" character varying, "password" character varying NOT NULL, "is_deleted" boolean NOT NULL DEFAULT false, CONSTRAINT "UQ_3c3ab3f49a87e6ddb607f3c4945" UNIQUE ("email"), CONSTRAINT "UQ_ffc81a3b97dcbf8e320d5106c0d" UNIQUE ("username"), CONSTRAINT "PK_16d4f7d636df336db11d87413e3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."post_media_type_enum" AS ENUM('image', 'video')`,
    );
    await queryRunner.query(
      `CREATE TABLE "Posts" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "description" character varying NOT NULL, "media_type" "public"."post_media_type_enum", "media_url" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "likes_number" integer NOT NULL DEFAULT '0', "userId" uuid, CONSTRAINT "PK_0f050d6d1112b2d07545b43f945" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "PasswordHistory" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "password" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "userId" uuid, CONSTRAINT "PK_13c0ab3dfab7a80ef69d1ee0bfa" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "Comments" ADD CONSTRAINT "FK_68844d71da70caf0f0f4b0ed72d" FOREIGN KEY ("postId") REFERENCES "Posts"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "Comments" ADD CONSTRAINT "FK_aa80cd9ae4c341f0aeba2401b10" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "Reactions" ADD CONSTRAINT "FK_a664faf81e5027a396a53f849ad" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "Reactions" ADD CONSTRAINT "FK_cf2018739f90313e8f7b39c4b39" FOREIGN KEY ("postId") REFERENCES "Posts"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "Reactions" ADD CONSTRAINT "FK_a4ae133ce0466e61a59e030cd6d" FOREIGN KEY ("commentId") REFERENCES "Comments"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "Posts" ADD CONSTRAINT "FK_a8237eded7a9a311081b65ed0b8" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "PasswordHistory" ADD CONSTRAINT "FK_5f9203666acb54353eee7f9753e" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "PasswordHistory" DROP CONSTRAINT "FK_5f9203666acb54353eee7f9753e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "Posts" DROP CONSTRAINT "FK_a8237eded7a9a311081b65ed0b8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "Reactions" DROP CONSTRAINT "FK_a4ae133ce0466e61a59e030cd6d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "Reactions" DROP CONSTRAINT "FK_cf2018739f90313e8f7b39c4b39"`,
    );
    await queryRunner.query(
      `ALTER TABLE "Reactions" DROP CONSTRAINT "FK_a664faf81e5027a396a53f849ad"`,
    );
    await queryRunner.query(
      `ALTER TABLE "Comments" DROP CONSTRAINT "FK_aa80cd9ae4c341f0aeba2401b10"`,
    );
    await queryRunner.query(
      `ALTER TABLE "Comments" DROP CONSTRAINT "FK_68844d71da70caf0f0f4b0ed72d"`,
    );
    await queryRunner.query(`DROP TABLE "PasswordHistory"`);
    await queryRunner.query(`DROP TABLE "Posts"`);
    await queryRunner.query(`DROP TYPE "public"."post_media_type_enum"`);
    await queryRunner.query(`DROP TABLE "Users"`);
    await queryRunner.query(`DROP TABLE "Reactions"`);
    await queryRunner.query(`DROP TYPE "public"."reaction_type_enum"`);
    await queryRunner.query(`DROP TABLE "Comments"`);
    await queryRunner.query(`DROP TYPE "public"."comment_media_type_enum"`);
  }
}
