const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const orderRoutes = require('./routes/order-routes');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
// 1. НОВІ ІМПОРТИ ДЛЯ GRAPHQL
const { graphqlHTTP } = require('express-graphql');
const schema = require('./graphql/schema'); // Підключаємо нашу схему (з файлу graphql/schema.js)

const app = express();
app.set('view engine', 'ejs');

const PORT = 3000;
const db = 'mongodb+srv://admin:adminpassword@cluster0.muqiett.mongodb.net/Lab4?appName=Cluster0';

mongoose
  .connect(db, { useNewUrlParser: true, useUnifiedTopology: true })
  .then((res) => console.log('Connected to DB'))
  .catch((error) => console.log(error));

app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
// Додаємо парсинг JSON для API запитів
app.use(express.json());
app.use(methodOverride('_method'));

// 2. Налаштування Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Order Management API',
      version: '1.0.0',
      description: 'API для управління замовленнями (Lab 4)',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },
  // Вказуємо, де шукати анотації для документації (у файлі роутів)
  apis: ['./routes/order-routes.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
// Створюємо маршрут для документації Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// 3. НОВИЙ МАРШРУТ ДЛЯ GRAPHQL
app.use('/graphql', graphqlHTTP({
  schema, // Передаємо GraphQL схему
  graphiql: true, // Включаємо GraphiQL - інтерфейс для тестування
}));


app.listen(PORT, (error) => {
  error ? console.log(error) : console.log(`listening port ${PORT}`);
});

app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.use(orderRoutes);

app.use((req, res) => {
  res.status(404).render('error', { title: 'Error' });
});