import { ProductoModel, CategoriaModel } from '../models/relaciones.js';

// GET /api/productos
export const getProductos = async (req, res) => {
  try {
    const productos = await ProductoModel.findAll({
      include: [
        {
          model: CategoriaModel,
          as: 'categoria',
          attributes: ['id', 'nombre', 'descripcion'],
        },
      ],
    });
    return res.status(200).json(productos);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al obtener los productos.',
      error: error.message,
    });
  }
};

// GET /api/productos/:id
export const getProductoById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({ message: 'El ID debe ser un número válido.' });
    }

    const producto = await ProductoModel.findByPk(id, {
      include: [
        {
          model: CategoriaModel,
          as: 'categoria',
          attributes: ['id', 'nombre', 'descripcion'],
        },
      ],
    });

    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado.' });
    }

    return res.status(200).json(producto);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al consultar el producto.',
      error: error.message,
    });
  }
};

// POST /api/productos
export const createProducto = async (req, res) => {
  try {
    const { nombre, precio, stock, estado, categoria_id } = req.body;

    if (!nombre || precio === undefined || !categoria_id) {
      return res.status(400).json({
        message: 'Los campos nombre, precio y categoria_id son obligatorios.',
      });
    }

    if (isNaN(Number(precio)) || Number(precio) <= 0) {
      return res.status(400).json({
        message: 'El precio debe ser un número mayor a 0.',
      });
    }

    if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
      return res.status(400).json({
        message: 'El stock debe ser un número entero mayor o igual a 0.',
      });
    }

    const categoriaExiste = await CategoriaModel.findByPk(categoria_id);
    if (!categoriaExiste) {
      return res.status(404).json({
        message: 'La categoría especificada (categoria_id) no existe.',
      });
    }

    const nuevoProducto = await ProductoModel.create({
      nombre: String(nombre).trim(),
      precio: Number(precio),
      stock: stock !== undefined ? Number(stock) : 0,
      estado: estado !== undefined ? Boolean(estado) : true,
      categoria_id,
    });

    return res.status(201).json({
      message: 'Producto creado correctamente.',
      data: nuevoProducto,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error al crear el producto.',
      error: error.message,
    });
  }
};

// PUT / PATCH /api/productos/:id
export const updateProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, precio, stock, estado, categoria_id } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ message: 'El ID debe ser un número válido.' });
    }

    const producto = await ProductoModel.findByPk(id);
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado.' });
    }

    if (nombre !== undefined && (typeof nombre !== 'string' || nombre.trim() === '')) {
      return res.status(400).json({ message: 'El nombre no puede estar vacío.' });
    }

    if (precio !== undefined && (isNaN(Number(precio)) || Number(precio) <= 0)) {
      return res.status(400).json({ message: 'El precio debe ser un número mayor a 0.' });
    }

    if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
      return res.status(400).json({
        message: 'El stock debe ser un número entero mayor o igual a 0.',
      });
    }

    if (categoria_id !== undefined) {
      const categoriaExiste = await CategoriaModel.findByPk(categoria_id);
      if (!categoriaExiste) {
        return res.status(404).json({
          message: 'La nueva categoría especificada no existe.',
        });
      }
    }

    await producto.update({
      nombre: nombre !== undefined ? nombre.trim() : producto.nombre,
      precio: precio !== undefined ? Number(precio) : producto.precio,
      stock: stock !== undefined ? Number(stock) : producto.stock,
      estado: estado !== undefined ? Boolean(estado) : producto.estado,
      categoria_id: categoria_id !== undefined ? categoria_id : producto.categoria_id,
    });

    return res.status(200).json({
      message: 'Producto actualizado correctamente.',
      data: producto,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error al actualizar el producto.',
      error: error.message,
    });
  }
};

// DELETE /api/productos/:id
export const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({ message: 'El ID debe ser un número válido.' });
    }

    const producto = await ProductoModel.findByPk(id);
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado.' });
    }

    await producto.destroy();
    return res.status(200).json({ message: 'Producto eliminado correctamente.' });
  } catch (error) {
    return res.status(500).json({
      message: 'Error al eliminar el producto.',
      error: error.message,
    });
  }
};