import { Column, Model, Table, DataType, HasMany, AllowNull } from 'sequelize-typescript';

interface UserCreationAttr {
    username: string,
    password: string,
    avatar_url?: string,
    bio?: string,
    refresh_token: string
}


@Table({ tableName: 'users' })
export class User extends Model<User, UserCreationAttr> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    declare id: number;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare username: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare password: string

    @Column({
        type: DataType.STRING,
    })
    declare avatar_url: string

    @Column({
        type: DataType.STRING,
    })
    declare bio: string

    @Column({
        type: DataType.STRING
    })
    declare refresh_token: string
}