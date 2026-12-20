import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [addedItems, setAddedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  async function fetchItems({ showLoading = false } = {}) {
    if (showLoading) setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error(`Failed to fetch items (${res.status})`);
      }
      const data = await res.json();
      const fetched = Array.isArray(data) ? data : data.items || [];
      setItems(fetched);
    } catch (err) {
      setError(err.message || 'Something went wrong while loading items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems({ showLoading: true });
  }, []);

  async function handleItemAdded(created) {
    if (created && created.name) {
      const itemToAdd = {
        id: created.id ?? `added-${created.name}-${Date.now()}`,
        ...created,
      };
      setAddedItems((prev) =>
        prev.some(
          (i) =>
            (itemToAdd.id != null && i.id === itemToAdd.id) ||
            i.name === itemToAdd.name
        )
          ? prev
          : [...prev, itemToAdd]
      );
    }
    await fetchItems({ showLoading: false });
  }

  const visibleItems = [
    ...items,
    ...addedItems.filter(
      (added) =>
        !items.some(
          (item) =>
            (added.id != null && item.id === added.id) ||
            item.name === added.name
        )
    ),
  ];

  return (
    <div>
      <h1>Items</h1>

      {loading && <p role="status">Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        selectedItem ? (
          <ItemDetail
            item={selectedItem}
            onBack={() => setSelectedItem(null)}
          />
        ) : (
          <>
            <ItemList items={visibleItems} onSelect={setSelectedItem} />
            <AddItemForm onItemAdded={handleItemAdded} />
          </>
        )
      )}
    </div>
  );
}