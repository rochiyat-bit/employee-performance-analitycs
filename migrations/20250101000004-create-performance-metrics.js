'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('performance_metrics', {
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
      metricType: {
        type: Sequelize.ENUM('task_completion', 'quality_score', 'attendance', 'goal_achievement', 'custom'),
        allowNull: false
      },
      value: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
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
    await queryInterface.addIndex('performance_metrics', ['employeeId'], {
      name: 'performance_metrics_employeeId_idx'
    });

    await queryInterface.addIndex('performance_metrics', ['metricType'], {
      name: 'performance_metrics_metricType_idx'
    });

    await queryInterface.addIndex('performance_metrics', ['date'], {
      name: 'performance_metrics_date_idx'
    });

    await queryInterface.addIndex('performance_metrics', ['employeeId', 'date'], {
      name: 'performance_metrics_employeeId_date_idx'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('performance_metrics');
  }
};
