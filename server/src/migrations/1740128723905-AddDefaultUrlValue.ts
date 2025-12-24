import { MigrationInterface, QueryRunner } from "typeorm";

export class AddDefaultUrlValue1740128723905 implements MigrationInterface {
    name = 'AddDefaultUrlValue1740128723905'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Users" ALTER COLUMN "profile_picture_url" SET DEFAULT 'https://i.pinimg.com/736x/0f/78/5d/0f785d55cea2a407ac8c1d0c6ef19292.jpg'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Users" ALTER COLUMN "profile_picture_url" DROP DEFAULT`);
    }

}
