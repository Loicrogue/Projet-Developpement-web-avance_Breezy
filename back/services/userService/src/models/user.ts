import { DataTypes, Model, Sequelize } from 'sequelize';

class T_user extends Model {
  public id_authentication!: number;
  public pathProfilPicture?: string;
  public pseudo!: string;
  public atPseudo!: string;
  public descriptionU!: string;
  public emplacement!: string;
  public birthday!: Date;
  public languageU!: number;
  public theme!: number;

  static initialize(sequelize: Sequelize) {
    T_user.init(
      {
        id_authentication: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          allowNull: false,
        },
        pathProfilPicture: {
          type: DataTypes.STRING(320),
          allowNull: true,
        },
        pseudo: {
          type: DataTypes.STRING(320),
          allowNull: true,
        },
        atPseudo: {
          type: DataTypes.STRING(320),
          allowNull: true,
        },
        descriptionU: {
          type: DataTypes.STRING(320),
          allowNull: true,
        },
        emplacement: {
          type: DataTypes.STRING(320),
          allowNull: true,
        },
        birthday: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        languageU: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        theme: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
      },
      {
        sequelize,
        tableName: 'T_user',
        timestamps: false,
      }
    );
  }
}

export default T_user;
