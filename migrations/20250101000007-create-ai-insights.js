'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ai_insights', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      employeeId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'employees',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      insightText: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      recommendations: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      generatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    // Add indexes
    await queryInterface.addIndex('ai_insights', ['employeeId'], {
      name: 'ai_insights_employeeId_idx'
    });

    await queryInterface.addIndex('ai_insights', ['generatedAt'], {
      name: 'ai_insights_generatedAt_idx'
    });

    await queryInterface.addIndex('ai_insights', ['employeeId', 'generatedAt'], {
      name: 'ai_insights_employeeId_generatedAt_idx'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ai_insights');
  }
};
