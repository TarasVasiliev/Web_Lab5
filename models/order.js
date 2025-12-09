const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderSchema = new Schema({
  employeeSurname: { // Прізвище співробітника
    type: String,
    required: true,
  },
  orderSum: {        // Сума замовлення
    type: Number,
    required: true,
  },
  productName: {     // Найменування товару
    type: String,
    required: true,
  },
  clientCompany: {   // Назва фірми-клієнта
    type: String,
    required: true,
  },
  customerSurname: { // Прізвище замовника
    type: String,
    required: true,
  }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;