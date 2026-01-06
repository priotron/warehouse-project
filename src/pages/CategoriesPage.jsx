import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/api';
import { Plus, Trash2 } from 'lucide-react';

const fetchCategories = async () => {
  const { data } = await api.get('/categories/');
  return data;
};

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [newName, setNewName] = useState('');

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  const createMutation = useMutation({
    mutationFn: (name) => api.post('/categories/', { name }),
    onSuccess: () => {
      queryClient.invalidateQueries(['categories']);
      setNewName('');
    },
    onError: (error) => {
      console.error('Ошибка добавления категории:', error);
      alert('Не удалось добавить категорию');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/categories/${id}/`),
    onSuccess: () => queryClient.invalidateQueries(['categories']),
    onError: (error) => {
      console.error('Ошибка удаления категории:', error);
      alert('Не удалось удалить категорию');
    },
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (newName.trim()) {
      createMutation.mutate(newName.trim());
    }
  };

  if (isLoading) {
    return <div className="flex justify-center p-10"><span className="loading loading-spinner loading-lg"></span></div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Категории</h1>

      <form onSubmit={handleAdd} className="flex gap-4 max-w-md">
        <input
          type="text"
          placeholder="Название категории"
          className="input input-bordered flex-1"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">
          Добавить
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.length === 0 ? (
          <p className="text-base-content/60">Категорий пока нет. Добавьте первую!</p>
        ) : (
          categories.map((cat) => (
            <div key={cat.id} className="card bg-base-100 shadow-xl">
              <div className="card-body flex flex-row items-center justify-between">
                <h3 className="card-title">{cat.name}</h3>
                <button
                  onClick={() => deleteMutation.mutate(cat.id)}
                  className="btn btn-ghost btn-circle btn-sm text-error"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}