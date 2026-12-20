export default function ItemDetail({ item, onBack }) {
  if (!item) return null;

  return (
    <div>
      <button type="button" onClick={onBack}>
        Back to list
      </button>
      <h2>{item.name}</h2>
      {item.description && <p>{item.description}</p>}
      {item.price !== undefined && item.price !== null && (
        <p>Price: ${item.price}</p>
      )}
      <p>ID: {item.id}</p>
    </div>
  );
}