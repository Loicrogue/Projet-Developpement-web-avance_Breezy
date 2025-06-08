import { DataTypes, Model, Sequelize, Optional } from "sequelize";

interface T_authAttributes {
  id_authentication: number;
  userRight: number;
  mail: string;
  password: string;
}

interface T_authCreationAttributes extends Optional<T_authAttributes, "id_authentication"> {}

class T_auth extends Model<T_authAttributes, T_authCreationAttributes> implements T_authAttributes {
  public id_authentication!: number;
  public userRight!: number;
  public mail!: string;
  public password!: string;

  static initialize(sequelize: Sequelize) {
    T_auth.init({
      id_authentication: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      userRight: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      mail: {
        type: DataTypes.STRING(320),
        allowNull: false,
      },
      password: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    }, {
      sequelize,
      tableName: "T_auth",
      timestamps: false,
    });
  }
}

export default T_auth;
