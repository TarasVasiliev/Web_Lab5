const {
    GraphQLSchema,
    GraphQLObjectType,
    GraphQLString,
    GraphQLInt,
    GraphQLList,
    GraphQLNonNull,
    GraphQLFloat,
    GraphQLBoolean // Додаємо GraphQLBoolean для зручності
} = require('graphql');

const Order = require('../models/order');

// 1. Опис типу даних Order (те, що ми повертаємо клієнту)
const OrderType = new GraphQLObjectType({
    name: 'Order',
    description: 'This represents a single order received by an employee.',
    fields: () => ({
        id: { type: new GraphQLNonNull(GraphQLString) },
        employeeSurname: { type: new GraphQLNonNull(GraphQLString) },
        orderSum: { type: new GraphQLNonNull(GraphQLFloat) },
        productName: { type: new GraphQLNonNull(GraphQLString) },
        clientCompany: { type: new GraphQLNonNull(GraphQLString) },
        customerSurname: { type: new GraphQLNonNull(GraphQLString) },
        createdAt: { type: GraphQLString },
        updatedAt: { type: GraphQLString },
    })
});

// 2. Опис кореневих запитів (Root Query - READ)
const RootQueryType = new GraphQLObjectType({
    name: 'Query',
    description: 'Root Query for fetching data',
    fields: () => ({
        orders: {
            type: new GraphQLList(OrderType),
            description: 'List of all orders',
            resolve: async () => await Order.find()
        },
        order: {
            type: OrderType,
            description: 'A single order by ID',
            args: { id: { type: new GraphQLNonNull(GraphQLString) } },
            resolve: async (parent, args) => await Order.findById(args.id)
        },
    })
});


// 3. Опис кореневих мутацій (Root Mutation - CREATE, UPDATE, DELETE)
const RootMutationType = new GraphQLObjectType({
    name: 'Mutation',
    description: 'Root Mutation for changing data',
    fields: () => ({
        // Мутація 1: Додавання (CREATE)
        addOrder: {
            type: OrderType, // Повертаємо створений об'єкт
            description: 'Adds a new order to the database.',
            args: {
                employeeSurname: { type: new GraphQLNonNull(GraphQLString) },
                orderSum: { type: new GraphQLNonNull(GraphQLFloat) },
                productName: { type: new GraphQLNonNull(GraphQLString) },
                clientCompany: { type: new GraphQLNonNull(GraphQLString) },
                customerSurname: { type: new GraphQLNonNull(GraphQLString) },
            },
            resolve: async (parent, args) => {
                const order = new Order(args);
                return await order.save();
            }
        },

        // Мутація 2: Редагування (UPDATE)
        updateOrder: {
            type: OrderType, // Повертаємо оновлений об'єкт
            description: 'Updates an existing order by ID.',
            args: {
                id: { type: new GraphQLNonNull(GraphQLString) },
                employeeSurname: { type: GraphQLString }, // Не обов'язкові при редагуванні
                orderSum: { type: GraphQLFloat },
                productName: { type: GraphQLString },
                clientCompany: { type: GraphQLString },
                customerSurname: { type: GraphQLString },
            },
            resolve: async (parent, args) => {
                const update = {};
                Object.keys(args).forEach(key => {
                    if (key !== 'id' && args[key] !== undefined) {
                        update[key] = args[key];
                    }
                });
                // { new: true } повертає оновлений документ
                return await Order.findByIdAndUpdate(args.id, update, { new: true });
            }
        },

        // Мутація 3: Видалення (DELETE)
        deleteOrder: {
            type: OrderType, // Повертаємо видалений об'єкт
            description: 'Deletes an order by ID.',
            args: {
                id: { type: new GraphQLNonNull(GraphQLString) },
            },
            resolve: async (parent, args) => {
                return await Order.findByIdAndDelete(args.id);
            }
        }
    })
});

// 4. Об'єднання запитів та мутацій у фінальну схему
const schema = new GraphQLSchema({
    query: RootQueryType,
    mutation: RootMutationType, // <--- ДОДАЛИ МУТАЦІЇ СЮДИ
});

module.exports = schema;