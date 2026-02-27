const express = require('express');
const app = express();
const userRoutes = require('./routes/user.routes');

app.use(express.json());
app.use(userRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});