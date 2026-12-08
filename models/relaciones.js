import { CategoriaModel } from './CategoriaModel.js';
import { ProductoModel } from './ProductoModel.js';

// Relación 1:N -> Una categoría tiene muchos productos
CategoriaModel.hasMany(ProductoModel, {
  foreignKey: 'categoria_id',
  as: 'productos',
  onDelete: 'RESTRICT',
  onUpdate: 'CASCADE',
});

// Cada producto pertenece a una categoría
ProductoModel.belongsTo(CategoriaModel, {
  foreignKey: 'categoria_id',
  as: 'categoria',
});

export { CategoriaModel, ProductoModel };