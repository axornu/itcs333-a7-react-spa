import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  async function fetchItems() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error(`Failed to fetch items (${res.status})`);
      }
      const data = await res.json();
      setItems(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError(err.message || 'Something went wrong while loading items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleItemAdded(created) {
    if (created && created.name) {
      setItems((prev) =>
        prev.some((i) => i.id === created.id || i.name === created.name)
          ? prev
          : [...prev, created]
      );
    }
    await fetchItems();
  }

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
            <ItemList items={items} onSelect={setSelectedItem} />
            <AddItemForm onItemAdded={handleItemAdded} />
          </>
        )
      )}
    </div>
  );
}