const Order = require('../models/order');

const handleError = (res, error) => {
  console.log(error);
  res.render('error', { title: 'Error' });
};

// Отримати одне замовлення
const getOrder = (req, res) => {
  Order
    .findById(req.params.id)
    .then(order => res.render('order', { order, title: 'Order Details' }))
    .catch((error) => handleError(res, error));
};

// Видалити замовлення
const deleteOrder = (req, res) => {
  Order
    .findByIdAndDelete(req.params.id)
    .then((result) => {
      res.sendStatus(200);
    })
    .catch((error) => handleError(res, error));
};

// Сторінка редагування
const getEditOrder = (req, res) => {
  Order
    .findById(req.params.id)
    .then(order => res.render('edit-order', { order, title: 'Edit Order' }))
    .catch((error) => handleError(res, error));
};

// Редагування замовлення
const editOrder = (req, res) => {
  const { employeeSurname, orderSum, productName, clientCompany, customerSurname } = req.body;
  const { id } = req.params;
  Order
    .findByIdAndUpdate(id, { employeeSurname, orderSum, productName, clientCompany, customerSurname })
    .then((result) => res.redirect(`/orders/${id}`))
    .catch((error) => handleError(res, error));
};

// Всі замовлення
const getOrders = (req, res) => {
  Order
    .find()
    .sort({ createdAt: -1 })
    .then(orders => res.render('orders', { orders, title: 'Orders' }))
    .catch((error) => handleError(res, error));
};

// Сторінка додавання
const getAddOrder = (req, res) => {
  res.render('add-order', { title: 'Add Order' });
};

// Додавання замовлення
const addOrder = (req, res) => {
  const { employeeSurname, orderSum, productName, clientCompany, customerSurname } = req.body;
  const order = new Order({ employeeSurname, orderSum, productName, clientCompany, customerSurname });
  order
    .save()
    .then((result) => res.redirect('/orders'))
    .catch((error) => handleError(res, error));
};

// API: JSON всіх замовлень
const getOrdersJSON = (req, res) => {
  Order
    .find()
    .sort({ createdAt: -1 })
    .then(orders => res.json(orders))
    .catch((error) => res.status(500).json({ error: error.message }));
};

// API: JSON одного замовлення
const getOrderJSON = (req, res) => {
  Order
    .findById(req.params.id)
    .then(order => {
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    })
    .catch((error) => res.status(500).json({ error: error.message }));
};

module.exports = {
  getOrder,
  deleteOrder,
  getEditOrder,
  editOrder,
  getOrders,
  getAddOrder,
  addOrder,
  getOrdersJSON,
  getOrderJSON
};