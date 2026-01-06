import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from '@tanstack/react-table';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import api from '../api/api';
import ProductModal from '../components/ProductModal';
import { Plus, Search, Edit, Trash2, AlertCircle } from 'lucide-react';

const fetchProducts = async () => {
  const { data } = await api.get('/products/');
  return data;
};

export default function ProductsPage() {
  const queryClient = useQueryClient();
  const [globalFilter, setGlobalFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const { data: products = [], isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/products/${id}/`),
    onSuccess: () => queryClient.invalidateQueries(['products']),
  });

  const columns = [
    { accessorKey: 'name', header: 'Название' },
    { accessorKey: 'item_code', header: 'SKU' },
    {
      accessorKey: 'category',
      header: 'Категория',
      cell: ({ row }) => row.original.category?.name || '—',
    },
    { accessorKey: 'selling_price', header: 'Цена продажи' },
    { accessorKey: 'cost_price', header: 'Себестоимость' },
    { accessorKey: 'min_stock', header: 'Мин. запас' },
    {
      id: 'actions',
      header: 'Действия',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              setEditingProduct(row.original);
              setModalOpen(true);
            }}
            className="btn btn-sm btn-outline btn-info"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => {
              if (confirm('Удалить продукт?')) {
                deleteMutation.mutate(row.original.id);
              }
            }}
            className="btn btn-sm btn-outline btn-error"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: products,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
  });

  if (isLoading) return <div className="flex justify-center p-10"><span className="loading loading-spinner loading-lg"></span></div>;

  if (isError) return <div className="alert alert-error">Ошибка загрузки продуктов</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-primary">Управление продуктами</h1>
        <button
          onClick={() => {
            setEditingProduct(null);
            setModalOpen(true);
          }}
          className="btn btn-primary gap-2"
        >
          <Plus size={20} /> Добавить продукт
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 text-base-content/60" size={20} />
        <input
          type="text"
          placeholder="Поиск по названию, SKU..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="input input-bordered w-full pl-10"
        />
      </div>

      <div className="overflow-x-auto rounded-box shadow-xl bg-base-100">
        <table className="table table-zebra w-full">
          <thead className="bg-base-200">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {{ asc: ' ↑', desc: ' ↓' }[header.column.getIsSorted()] ?? null}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-12">
                  Нет продуктов. Добавьте первый!
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map(row => (
                <tr key={row.id} className="hover">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {table.getPageCount() > 1 && (
        <div className="flex justify-center gap-2">
          <button className="btn btn-sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
            Назад
          </button>
          <span className="flex items-center px-4">
            Страница {table.getState().pagination.pageIndex + 1} из {table.getPageCount()}
          </span>
          <button className="btn btn-sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            Вперед
          </button>
        </div>
      )}

      <ProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        product={editingProduct}
        onSuccess={() => queryClient.invalidateQueries(['products'])}
      />
    </div>
  );
}