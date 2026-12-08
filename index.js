import express from 'express';
import cors from 'cors';
import { PORT } from './config/config.js';
import { sequelize } from './db/conexion.js';

// Importar relaciones para registrar ambos modelos y sus claves foráneas
import './models/relaciones.js';

import categoriaRouter from './router/CategoriaRouter.js';
import productoRouter from './router/ProductoRouter.js';

const _PORT = PORT || 3000;
const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/categorias', categoriaRouter);
app.use('/api/productos', productoRouter);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada.' });
});

const main = async () => {
  try {
    await sequelize.authenticate();
    console.log('Base de datos conectada.');
    await sequelize.sync({ alter: false });
    console.log('Modelos sincronizados correctamente.');
    app.listen(_PORT, () => {
      console.log(`Servidor corriendo en el puerto => ${_PORT}`);
    });
  } catch (error) {
    console.error(`Error al iniciar el servidor: ${error.message}`);
  }
};

main();