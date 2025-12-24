import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUuidInReactionsTable1746443995610 implements MigrationInterface {
    name = 'AddUuidInReactionsTable1746443995610'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Reactions" DROP CONSTRAINT "PK_8e7a9226a42a2a796ce5993a5a2"`);
        await queryRunner.query(`ALTER TABLE "Reactions" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "Reactions" ADD "id" uuid NOT NULL DEFAULT uuid_generate_v4()`);
        await queryRunner.query(`ALTER TABLE "Reactions" ADD CONSTRAINT "PK_8e7a9226a42a2a796ce5993a5a2" PRIMARY KEY ("id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Reactions" DROP CONSTRAINT "PK_8e7a9226a42a2a796ce5993a5a2"`);
        await queryRunner.query(`ALTER TABLE "Reactions" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "Reactions" ADD "id" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "Reactions" ADD CONSTRAINT "PK_8e7a9226a42a2a796ce5993a5a2" PRIMARY KEY ("id")`);
    }

}
