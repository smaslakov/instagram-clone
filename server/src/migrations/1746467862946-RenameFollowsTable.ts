import { MigrationInterface, QueryRunner } from "typeorm";

export class RenameFollowsTable1746467862946 implements MigrationInterface {
    name = 'RenameFollowsTable1746467862946'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "Follows" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "followerId" uuid, "followedId" uuid, CONSTRAINT "PK_432518cf52923f5eae9e05d80f8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "Follows" ADD CONSTRAINT "FK_e3acdcd1abcff906ce92f6b9a2b" FOREIGN KEY ("followerId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Follows" ADD CONSTRAINT "FK_9fb7a8ce2c8f2dbc83e23e02ab2" FOREIGN KEY ("followedId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Follows" DROP CONSTRAINT "FK_9fb7a8ce2c8f2dbc83e23e02ab2"`);
        await queryRunner.query(`ALTER TABLE "Follows" DROP CONSTRAINT "FK_e3acdcd1abcff906ce92f6b9a2b"`);
        await queryRunner.query(`DROP TABLE "Follows"`);
    }

}
