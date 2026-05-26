const express = require('express');
const { mountSwagger } = require('./swagger');

const app = express();
const PORT = process.env.PORT || 3000;
const SERVER_ID = process.env.SERVER_ID || 'backend-1';

mountSwagger(app);

app.get('/', (req, res) => {
  res.json({
    message: 'Response from backend server',
    server: SERVER_ID,
    port: PORT,
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server ${SERVER_ID} started on port ${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
});
