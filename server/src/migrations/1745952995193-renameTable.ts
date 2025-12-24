import { MigrationInterface, QueryRunner } from "typeorm";

export class RenameTable1745952995193 implements MigrationInterface {
    name = 'RenameTable1745952995193'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "FilesUrl" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "file_url" character varying NOT NULL, "file_type" "public"."file_type_enum" NOT NULL, "post_id" uuid, CONSTRAINT "PK_d492d71b22ee0d32313d63ea0b1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "FilesUrl" ADD CONSTRAINT "FK_5c45a0b33a3874eaad1cd39713c" FOREIGN KEY ("post_id") REFERENCES "Posts"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "FilesUrl" DROP CONSTRAINT "FK_5c45a0b33a3874eaad1cd39713c"`);
        await queryRunner.query(`DROP TABLE "FilesUrl"`);
    }

}
