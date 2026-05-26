require('dotenv').config();
const { Sequelize } = require('sequelize');

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5433,
  database: process.env.DB_NAME || 'users_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
};

console.log('Проверка подключения:');
console.log(`  хост:     ${config.host}`);
console.log(`  порт:     ${config.port}`);
console.log(`  база:     ${config.database}`);
console.log(`  пользователь: ${config.user}`);
console.log(`  длина пароля: ${config.password ? config.password.length : 0} символов`);
console.log('');

if (!config.password) {
  console.error('ОШИБКА: DB_PASSWORD пустой в файле .env');
  process.exit(1);
}

const sequelize = new Sequelize(config.database, config.user, config.password, {
  host: config.host,
  port: config.port,
  dialect: 'postgres',
  logging: false,
});

sequelize
  .authenticate()
  .then(() => {
    console.log('УСПЕХ: подключение работает! Запускайте: npm start');
    process.exit(0);
  })
  .catch((err) => {
    const code = err.original?.code || '';
    console.error('ОШИБКА подключения:', err.message);
    console.log('');
    if (code === '28P01') {
      console.log('Причина: неверный логин или пароль.');
      console.log('Сделайте в pgAdmin (порт 5433) ОДНУ команду за раз:');
      console.log("  1) ALTER USER postgres WITH PASSWORD '0601';");
      console.log('  2) CREATE DATABASE users_db;  (если базы ещё нет)');
      console.log('');
      console.log('Или создайте отдельного пользователя (см. setup-user.sql)');
    } else if (code === '3D000') {
      console.log('Причина: база users_db не существует.');
      console.log('В pgAdmin: Databases → Create → Database → users_db');
    } else if (code === 'ECONNREFUSED') {
      console.log('Причина: PostgreSQL не запущен или неверный порт.');
      console.log('В pgAdmin посмотрите порт (скорее всего 5433) и укажите DB_PORT в .env');
    }
    process.exit(1);
  });
