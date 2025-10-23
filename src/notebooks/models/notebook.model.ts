import { Column, Model, Table, DataType } from 'sequelize-typescript';

interface NotebookCreationAttr {
    user_id: number;
    title: string;
    is_favorite?: boolean;
}

@Table({ tableName: 'notebooks' })
export class Notebook extends Model<Notebook, NotebookCreationAttr> {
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
    })
    declare title: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
    })
    declare is_favorite: boolean;
}
