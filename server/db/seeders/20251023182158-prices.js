'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Prices', [
      {
        type: 'Взрослый билет (будни)',
        adult_price: 1200.00,
        child_price: 600.00,
        is_weekend: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        type: 'Детский билет (будни)',
        adult_price: 1000.00,
        child_price: 500.00,
        is_weekend: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        type: 'Семейный билет (будни)',
        adult_price: 3500.00,
        child_price: 1800.00,
        is_weekend: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        type: 'Взрослый билет (выходные)',
        adult_price: 1800.00,
        child_price: 900.00,
        is_weekend: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        type: 'Детский билет (выходные)',
        adult_price: 1500.00,
        child_price: 750.00,
        is_weekend: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        type: 'Семейный билет (выходные)',
        adult_price: 4800.00,
        child_price: 2400.00,
        is_weekend: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        type: 'Годовой абонемент',
        adult_price: 8500.00,
        child_price: 4500.00,
        is_weekend: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        type: 'Экскурсионный билет',
        adult_price: 2000.00,
        child_price: 1000.00,
        is_weekend: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Prices', null, {});
  }
};