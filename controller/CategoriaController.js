import { CategoriaModel, ProductoModel } from '../models/relaciones.js';

// GET /api/categorias
export const getCategorias = async (req, res) => {
  try {
    const categorias = await CategoriaModel.findAll({
      include: [
        {
          model: ProductoModel,
          as: 'productos',
        },
      ],
    });
    return res.status(200).json(categorias);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al obtener las categorías.',
      error: error.message,
    });
  }
};

// GET /api/categorias/:id
export const getCategoriaById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({ message: 'El ID debe ser un número válido.' });
    }

    const categoria = await CategoriaModel.findByPk(id, {
      include: [
        {
          model: ProductoModel,
          as: 'productos',
        },
      ],
    });

    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada.' });
    }

    return res.status(200).json(categoria);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al consultar la categoría.',
      error: error.message,
    });
  }
};

// POST /api/categorias
export const createCategoria = async (req, res) => {
  try {
    const { nombre, descripcion, estado } = req.body;

    if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
      return res.status(400).json({
        message: 'El campo nombre es obligatorio y debe ser texto válido.',
      });
    }

    const nuevaCategoria = await CategoriaModel.create({
      nombre: nombre.trim(),
      descripcion: descripcion ? String(descripcion).trim() : null,
      estado: estado !== undefined ? Boolean(estado) : true,
    });

    return res.status(201).json({
      message: 'Categoría creada correctamente.',
      data: nuevaCategoria,
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({
        message: 'Ya existe una categoría registrada con ese nombre.',
      });
    }
    return res.status(500).json({
      message: 'Error al crear la categoría.',
      error: error.message,
    });
  }
};

// PUT / PATCH /api/categorias/:id
export const updateCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, estado } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ message: 'El ID debe ser un número válido.' });
    }

    const categoria = await CategoriaModel.findByPk(id);
    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada.' });
    }

    if (nombre !== undefined && (typeof nombre !== 'string' || nombre.trim() === '')) {
      return res.status(400).json({ message: 'El nombre no puede estar vacío.' });
    }

    await categoria.update({
      nombre: nombre !== undefined ? nombre.trim() : categoria.nombre,
      descripcion: descripcion !== undefined ? descripcion : categoria.descripcion,
      estado: estado !== undefined ? Boolean(estado) : categoria.estado,
    });

    return res.status(200).json({
      message: 'Categoría actualizada correctamente.',
      data: categoria,
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({
        message: 'Ya existe otra categoría con ese nombre.',
      });
    }
    return res.status(500).json({
      message: 'Error al actualizar la categoría.',
      error: error.message,
    });
  }
};

// DELETE /api/categorias/:id
export const deleteCategoria = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({ message: 'El ID debe ser un número válido.' });
    }

    const categoria = await CategoriaModel.findByPk(id);
    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada.' });
    }

    const productosAsociados = await ProductoModel.count({
      where: { categoria_id: id },
    });

    if (productosAsociados > 0) {
      return res.status(409).json({
        message: 'No se puede eliminar la categoría porque tiene productos asociados.',
      });
    }

    await categoria.destroy();
    return res.status(200).json({ message: 'Categoría eliminada correctamente.' });
  } catch (error) {
    return res.status(500).json({
      message: 'Error al eliminar la categoría.',
      error: error.message,
    });
  }
};