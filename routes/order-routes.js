const express = require('express');
const router = express.Router();
const {
  getOrder,
  deleteOrder,
  getEditOrder,
  editOrder,
  getOrders,
  getAddOrder,
  addOrder,
  getOrdersJSON,
  getOrderJSON
} = require('../controllers/order-controller');

// --- WEB ROUTES ---
router.get('/orders', getOrders);
router.get('/add-order', getAddOrder);
router.post('/add-order', addOrder);
router.get('/orders/:id', getOrder);
router.delete('/orders/:id', deleteOrder);
router.get('/edit/:id', getEditOrder);
router.put('/edit/:id', editOrder);

// --- API DOCS (SWAGGER) ---

/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       required:
 *         - employeeSurname
 *         - orderSum
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the order
 *         employeeSurname:
 *           type: string
 *           description: The employee surname
 *         orderSum:
 *           type: number
 *           description: Total sum of the order
 *         productName:
 *           type: string
 *           description: Name of the product
 *         clientCompany:
 *           type: string
 *           description: Name of the client company
 *         customerSurname:
 *           type: string
 *           description: The customer surname
 */

/**
 * @swagger
 * tags:
 * name: Orders
 * description: The orders managing API
 */

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Returns the list of all the orders
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: The list of the orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 */
router.get('/api/orders', getOrdersJSON);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get the order by id
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The order id
 *     responses:
 *       200:
 *         description: The order description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       404:
 *         description: The order was not found
 */
router.get('/api/orders/:id', getOrderJSON);

module.exports = router;