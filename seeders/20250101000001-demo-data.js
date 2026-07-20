'use strict';

const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('password123', 12);

    // 1. Seed Departments
    const departments = await queryInterface.bulkInsert('departments', [
      { name: 'Engineering', description: 'Software development and technical operations', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Sales', description: 'Sales and business development', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Marketing', description: 'Marketing and brand management', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Human Resources', description: 'HR and talent management', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Operations', description: 'Operations and logistics', createdAt: new Date(), updatedAt: new Date() },
    ], { returning: true });

    // 2. Seed Users (3 admins, 5 managers, 20 employees)
    const users = await queryInterface.bulkInsert('users', [
      // Admins
      { email: 'admin1@company.com', password: hashedPassword, role: 'admin', createdAt: new Date(), updatedAt: new Date() },
      { email: 'admin2@company.com', password: hashedPassword, role: 'admin', createdAt: new Date(), updatedAt: new Date() },
      { email: 'admin3@company.com', password: hashedPassword, role: 'admin', createdAt: new Date(), updatedAt: new Date() },

      // Managers
      { email: 'manager.eng@company.com', password: hashedPassword, role: 'manager', createdAt: new Date(), updatedAt: new Date() },
      { email: 'manager.sales@company.com', password: hashedPassword, role: 'manager', createdAt: new Date(), updatedAt: new Date() },
      { email: 'manager.marketing@company.com', password: hashedPassword, role: 'manager', createdAt: new Date(), updatedAt: new Date() },
      { email: 'manager.hr@company.com', password: hashedPassword, role: 'manager', createdAt: new Date(), updatedAt: new Date() },
      { email: 'manager.ops@company.com', password: hashedPassword, role: 'manager', createdAt: new Date(), updatedAt: new Date() },

      // Employees
      { email: 'emp1@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp2@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp3@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp4@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp5@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp6@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp7@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp8@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp9@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp10@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp11@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp12@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp13@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp14@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp15@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp16@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp17@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp18@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp19@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
      { email: 'emp20@company.com', password: hashedPassword, role: 'employee', createdAt: new Date(), updatedAt: new Date() },
    ], { returning: true });

    // 3. Seed Employees
    await queryInterface.bulkInsert('employees', [
      // Admins
      { userId: 1, name: 'Alice Admin', departmentId: 1, position: 'CTO', hireDate: '2020-01-15', managerId: null, createdAt: new Date(), updatedAt: new Date() },
      { userId: 2, name: 'Bob Admin', departmentId: 4, position: 'CHRO', hireDate: '2020-02-01', managerId: null, createdAt: new Date(), updatedAt: new Date() },
      { userId: 3, name: 'Charlie Admin', departmentId: 5, position: 'COO', hireDate: '2020-03-10', managerId: null, createdAt: new Date(), updatedAt: new Date() },

      // Managers
      { userId: 4, name: 'David Manager', departmentId: 1, position: 'Engineering Manager', hireDate: '2021-04-15', managerId: 1, createdAt: new Date(), updatedAt: new Date() },
      { userId: 5, name: 'Emma Manager', departmentId: 2, position: 'Sales Manager', hireDate: '2021-05-01', managerId: null, createdAt: new Date(), updatedAt: new Date() },
      { userId: 6, name: 'Frank Manager', departmentId: 3, position: 'Marketing Manager', hireDate: '2021-06-10', managerId: null, createdAt: new Date(), updatedAt: new Date() },
      { userId: 7, name: 'Grace Manager', departmentId: 4, position: 'HR Manager', hireDate: '2021-07-20', managerId: 2, createdAt: new Date(), updatedAt: new Date() },
      { userId: 8, name: 'Henry Manager', departmentId: 5, position: 'Operations Manager', hireDate: '2021-08-15', managerId: 3, createdAt: new Date(), updatedAt: new Date() },

      // Employees - Engineering (4)
      { userId: 9, name: 'Ivan Engineer', departmentId: 1, position: 'Senior Developer', hireDate: '2022-01-10', managerId: 4, createdAt: new Date(), updatedAt: new Date() },
      { userId: 10, name: 'Julia Developer', departmentId: 1, position: 'Full Stack Developer', hireDate: '2022-02-15', managerId: 4, createdAt: new Date(), updatedAt: new Date() },
      { userId: 11, name: 'Kevin Coder', departmentId: 1, position: 'Backend Developer', hireDate: '2022-03-20', managerId: 4, createdAt: new Date(), updatedAt: new Date() },
      { userId: 12, name: 'Laura Frontend', departmentId: 1, position: 'Frontend Developer', hireDate: '2022-04-25', managerId: 4, createdAt: new Date(), updatedAt: new Date() },

      // Employees - Sales (4)
      { userId: 13, name: 'Mike Sales', departmentId: 2, position: 'Sales Executive', hireDate: '2022-05-10', managerId: 5, createdAt: new Date(), updatedAt: new Date() },
      { userId: 14, name: 'Nancy Sales', departmentId: 2, position: 'Account Manager', hireDate: '2022-06-15', managerId: 5, createdAt: new Date(), updatedAt: new Date() },
      { userId: 15, name: 'Oscar Business', departmentId: 2, position: 'Business Development', hireDate: '2022-07-20', managerId: 5, createdAt: new Date(), updatedAt: new Date() },
      { userId: 16, name: 'Paula Sales', departmentId: 2, position: 'Sales Representative', hireDate: '2022-08-25', managerId: 5, createdAt: new Date(), updatedAt: new Date() },

      // Employees - Marketing (4)
      { userId: 17, name: 'Quinn Marketing', departmentId: 3, position: 'Marketing Specialist', hireDate: '2022-09-10', managerId: 6, createdAt: new Date(), updatedAt: new Date() },
      { userId: 18, name: 'Rachel Content', departmentId: 3, position: 'Content Writer', hireDate: '2022-10-15', managerId: 6, createdAt: new Date(), updatedAt: new Date() },
      { userId: 19, name: 'Steve Social', departmentId: 3, position: 'Social Media Manager', hireDate: '2022-11-20', managerId: 6, createdAt: new Date(), updatedAt: new Date() },
      { userId: 20, name: 'Tina Design', departmentId: 3, position: 'Graphic Designer', hireDate: '2022-12-25', managerId: 6, createdAt: new Date(), updatedAt: new Date() },

      // Employees - HR (4)
      { userId: 21, name: 'Uma HR', departmentId: 4, position: 'HR Specialist', hireDate: '2023-01-10', managerId: 7, createdAt: new Date(), updatedAt: new Date() },
      { userId: 22, name: 'Victor Recruiter', departmentId: 4, position: 'Recruiter', hireDate: '2023-02-15', managerId: 7, createdAt: new Date(), updatedAt: new Date() },
      { userId: 23, name: 'Wendy Training', departmentId: 4, position: 'Training Coordinator', hireDate: '2023-03-20', managerId: 7, createdAt: new Date(), updatedAt: new Date() },
      { userId: 24, name: 'Xander Benefits', departmentId: 4, position: 'Benefits Administrator', hireDate: '2023-04-25', managerId: 7, createdAt: new Date(), updatedAt: new Date() },

      // Employees - Operations (4)
      { userId: 25, name: 'Yolanda Ops', departmentId: 5, position: 'Operations Specialist', hireDate: '2023-05-10', managerId: 8, createdAt: new Date(), updatedAt: new Date() },
      { userId: 26, name: 'Zack Logistics', departmentId: 5, position: 'Logistics Coordinator', hireDate: '2023-06-15', managerId: 8, createdAt: new Date(), updatedAt: new Date() },
      { userId: 27, name: 'Amy Process', departmentId: 5, position: 'Process Manager', hireDate: '2023-07-20', managerId: 8, createdAt: new Date(), updatedAt: new Date() },
      { userId: 28, name: 'Ben Quality', departmentId: 5, position: 'Quality Analyst', hireDate: '2023-08-25', managerId: 8, createdAt: new Date(), updatedAt: new Date() },
    ], {});

    // Helper function to get random date in range
    const getRandomDate = (startDaysAgo, endDaysAgo) => {
      const now = new Date();
      const days = Math.floor(Math.random() * (startDaysAgo - endDaysAgo)) + endDaysAgo;
      const date = new Date(now);
      date.setDate(date.getDate() - days);
      return date.toISOString().split('T')[0];
    };

    // 4. Seed Performance Metrics (3 months of data)
    const metricsData = [];
    for (let employeeId = 9; employeeId <= 28; employeeId++) {
      for (let i = 0; i < 12; i++) {
        const date = getRandomDate(90 - i * 7, 90 - (i + 1) * 7);
        metricsData.push(
          { employeeId: employeeId - 8, metricType: 'task_completion', value: Math.floor(Math.random() * 30) + 70, date, notes: null, createdAt: new Date(), updatedAt: new Date() },
          { employeeId: employeeId - 8, metricType: 'quality_score', value: Math.floor(Math.random() * 20) + 75, date, notes: null, createdAt: new Date(), updatedAt: new Date() },
          { employeeId: employeeId - 8, metricType: 'attendance', value: Math.floor(Math.random() * 15) + 85, date, notes: null, createdAt: new Date(), updatedAt: new Date() },
        );
      }
    }
    await queryInterface.bulkInsert('performance_metrics', metricsData, {});

    // 5. Seed Tasks
    const tasksData = [];
    const taskStatuses = ['todo', 'in_progress', 'completed'];
    for (let employeeId = 9; employeeId <= 28; employeeId++) {
      for (let i = 0; i < 10; i++) {
        const status = taskStatuses[Math.floor(Math.random() * taskStatuses.length)];
        const deadline = new Date();
        deadline.setDate(deadline.getDate() + Math.floor(Math.random() * 30));
        tasksData.push({
          employeeId: employeeId - 8,
          title: `Task ${i + 1} for employee ${employeeId - 8}`,
          description: `Description for task ${i + 1}`,
          status,
          completedAt: status === 'completed' ? new Date() : null,
          deadline,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
    }
    await queryInterface.bulkInsert('tasks', tasksData, {});

    // 6. Seed Goals
    const goalsData = [];
    for (let employeeId = 9; employeeId <= 28; employeeId++) {
      const deadline = new Date();
      deadline.setMonth(deadline.getMonth() + 3);
      goalsData.push({
        employeeId: employeeId - 8,
        title: `Q1 Performance Goal for ${employeeId - 8}`,
        description: 'Achieve quarterly performance targets',
        target: 100,
        current: Math.floor(Math.random() * 60) + 30,
        deadline,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    await queryInterface.bulkInsert('goals', goalsData, {});

    console.log('✅ Database seeded successfully!');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('attendance', null, {});
    await queryInterface.bulkDelete('ai_insights', null, {});
    await queryInterface.bulkDelete('goals', null, {});
    await queryInterface.bulkDelete('tasks', null, {});
    await queryInterface.bulkDelete('performance_metrics', null, {});
    await queryInterface.bulkDelete('employees', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('departments', null, {});
  }
};
