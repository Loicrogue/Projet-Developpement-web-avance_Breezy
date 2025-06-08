import { DataTypes, Model, Sequelize, Optional } from "sequelize";

interface T_refreshTokenAttributes {
  id_refreshToken: number;
  token: string;
}

interface T_refreshTokenCreationAttributes extends Optional<T_refreshTokenAttributes, "id_refreshToken"> {}

class T_refreshToken extends Model<T_refreshTokenAttributes, T_refreshTokenCreationAttributes> implements T_refreshTokenAttributes {
  public id_refreshToken!: number;
  public token!: string;

  static initialize(sequelize: Sequelize) {
    T_refreshToken.init({
      id_refreshToken: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      token: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    }, {
      sequelize,
      tableName: "T_refreshToken",
      timestamps: false,
    });
  }
}

export default T_refreshToken;