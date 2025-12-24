import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPostsFilesUrlTable1745936123157 implements MigrationInterface {
    name = 'AddPostsFilesUrlTable1745936123157'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."file_type_enum" AS ENUM('image', 'video')`);
        await queryRunner.query(`CREATE TABLE "PostsFilesUrl" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "file_url" character varying NOT NULL, "file_type" "public"."file_type_enum" NOT NULL, "post_id" uuid, CONSTRAINT "PK_b18539943ef3ea2314518d74d0a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "Posts" DROP COLUMN "media_type"`);
        await queryRunner.query(`DROP TYPE "public"."post_media_type_enum"`);
        await queryRunner.query(`ALTER TABLE "Posts" DROP COLUMN "media_url"`);
        await queryRunner.query(`ALTER TABLE "PostsFilesUrl" ADD CONSTRAINT "FK_bab9b67bbae4e0e100a44e8f420" FOREIGN KEY ("post_id") REFERENCES "Posts"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "PostsFilesUrl" DROP CONSTRAINT "FK_bab9b67bbae4e0e100a44e8f420"`);
        await queryRunner.query(`ALTER TABLE "Posts" ADD "media_url" character varying`);
        await queryRunner.query(`CREATE TYPE "public"."post_media_type_enum" AS ENUM('image', 'video')`);
        await queryRunner.query(`ALTER TABLE "Posts" ADD "media_type" "public"."post_media_type_enum"`);
        await queryRunner.query(`DROP TABLE "PostsFilesUrl"`);
        await queryRunner.query(`DROP TYPE "public"."file_type_enum"`);
    }

}
