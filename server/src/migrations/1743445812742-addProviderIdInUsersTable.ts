import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProviderIdInUsersTable1743445812742 implements MigrationInterface {
    name = 'AddProviderIdInUsersTable1743445812742'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Users" ADD "providerId" character varying`);
        await queryRunner.query(`ALTER TABLE "Users" ALTER COLUMN "password" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Users" ALTER COLUMN "password" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "Users" DROP COLUMN "providerId"`);
    }

}
