const express = require('express');
const sequelize = require('./config/database');
const usersRouter = require('./routes/users');
const { mountSwagger } = require('./swagger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
mountSwagger(app);
app.use('/api/users', usersRouter);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('Connected to PostgreSQL');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
    });
  } catch (err) {
    const code = err.original?.code || '';
    console.error('Не удалось подключиться к PostgreSQL:', err.message);
    if (code === '28P01') {
      console.error('→ Неверный пароль или пользователь. Проверьте .env и выполните setup-user.sql в pgAdmin.');
    } else if (code === '3D000') {
      console.error('→ База users_db не найдена. Создайте её в pgAdmin.');
    }
    console.error('→ Диагностика: node check-db.js');
    process.exit(1);
  }
}

start();
