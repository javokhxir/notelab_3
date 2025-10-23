import { Column, Model, Table, DataType } from 'sequelize-typescript';

interface SettingsCreationAttr {
    user_id: number;
    theme?: string;
    language?: string;
}

@Table({ tableName: 'settings' })
export class Settings extends Model<Settings, SettingsCreationAttr> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    declare id: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    declare user_id: number;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: 'light',
    })
    declare theme: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: 'en',
    })
    declare language: string;
}
