import { useState, useEffect } from 'react';
import api from '../api/api';

export default function ProductModal({ isOpen, onClose, product = null, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    item_code: '',
    category: '',
    selling_price: '',
    cost_price: '',
    min_stock: 0,
    default_supplier: '',
  });

  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateSKU = async () => {
    try {
      const res = await api.get('/products/');
      const products = res.data;
      const numbers = products
        .map(p => {
          const match = p.item_code.match(/PROD-(\d+)/);
          return match ? parseInt(match[1]) : 0;
        })
        .filter(n => n > 0);
      const maxNum = numbers.length > 0 ? Math.max(...numbers) : 0;
      return `PROD-${String(maxNum + 1).padStart(3, '0')}`;
    } catch (err) {
      return `PROD-${Date.now().toString().slice(-6)}`;
    }
  };

  useEffect(() => {
    if (isOpen) {
      const loadRefs = async () => {
        try {
          const [catRes, supRes] = await Promise.all([
            api.get('/categories/'),
            api.get('/suppliers/'),
          ]);
          setCategories(catRes.data);
          setSuppliers(supRes.data);
        } catch (err) {
          console.error('Ошибка загрузки справочников:', err);
        }
      };
      loadRefs();

      if (product) {
        setFormData({
          name: product.name || '',
          item_code: product.item_code || '',
          category: product.category?.id || '',
          selling_price: product.selling_price || '',
          cost_price: product.cost_price || '',
          min_stock: product.min_stock || 0,
          default_supplier: product.default_supplier?.id || '',
        });
      } else {
        generateSKU().then(sku => {
          setFormData({
            name: '',
            item_code: sku,
            category: '',
            selling_price: '',
            cost_price: '',
            min_stock: 0,
            default_supplier: '',
          });
        });
      }
    }
  }, [isOpen, product]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (product) {
        await api.put(`/products/${product.id}/`, formData);
      } else {
        await api.post('/products/', formData);
      }
      onSuccess();
      onClose();
    } catch (err) {
      alert('Ошибка: ' + (err.response?.data ? JSON.stringify(err.response.data) : err.message));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // ФИКС: модалка полностью независима от Layout, не ломает Navbar
  return (
    <>
      {/* Оверлей */}
      <div className="fixed inset-0 z-40 bg-black/60" onClick={onClose} />

      {/* Модалка */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="relative w-full max-w-3xl bg-base-100 rounded-box shadow-2xl">
          {/* Кнопка закрытия */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 btn btn-circle btn-ghost btn-sm z-10"
          >
            ✕
          </button>

          <div className="p-8 pt-12">
            <h3 className="text-2xl font-bold mb-8">
              {product ? 'Редактировать продукт' : 'Добавить новый продукт'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="label">
                  <span className="label-text font-medium">Название продукта</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-medium">SKU (автоматически)</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-base-200"
                  value={formData.item_code}
                  readOnly
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-medium">Категория</span>
                </label>
                <select
                  className="select select-bordered w-full"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="">Выберите категорию</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">
                    <span className="label-text font-medium">Цена продажи</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    className="input input-bordered w-full"
                    value={formData.selling_price}
                    onChange={(e) => setFormData({ ...formData, selling_price: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-medium">Себестоимость</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    className="input input-bordered w-full"
                    value={formData.cost_price}
                    onChange={(e) => setFormData({ ...formData, cost_price: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-medium">Минимальный запас</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={formData.min_stock}
                  onChange={(e) => setFormData({ ...formData, min_stock: e.target.value })}
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-medium">Поставщик по умолчанию</span>
                </label>
                <select
                  className="select select-bordered w-full"
                  value={formData.default_supplier}
                  onChange={(e) => setFormData({ ...formData, default_supplier: e.target.value })}
                >
                  <option value="">Не выбран</option>
                  {suppliers.map((sup) => (
                    <option key={sup.id} value={sup.id}>
                      {sup.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-4 mt-8">
                <button type="button" onClick={onClose} className="btn btn-outline">
                  Отмена
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <span className="loading loading-spinner"></span> : 'Сохранить'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}