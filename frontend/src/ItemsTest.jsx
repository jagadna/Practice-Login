import { useState } from "react";

export default function ItemsTest() {
  const [title, setTitle] = useState("");
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  async function handleAddItem(e) {
    e.preventDefault(); // stop page reload

    if (!title.trim()) {
      setMessage("Please enter a title");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost:8000/items?title=" + encodeURIComponent(title),
        {
          method: "POST",
        }
      );

      if (!res.ok) {
        setMessage("Error: " + res.status);
        return;
      }

      const data = await res.json();
      setMessage("Item saved with id " + data.id);
      setTitle(""); // clear input
      await loadItems(); // refresh list
    } catch (err) {
      console.error(err);
      setMessage("Error talking to backend");
    }
  }

  async function loadItems() {
    try {
      const res = await fetch("http://localhost:8000/items");
      if (!res.ok) {
        setMessage("Error: " + res.status);
        return;
      }
      const data = await res.json();
      setItems(data); // data is an array of {id, title}
    } catch (err) {
      console.error(err);
      setMessage("Error loading items");
    }
  }

  return (
    <div>
      <h2>Items (FastAPI + Postgres)</h2>

      <form onSubmit={handleAddItem}>
        <input
          type="text"
          placeholder="Item title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add item</button>
      </form>

      <button onClick={loadItems} style={{ marginTop: "8px" }}>
        Load items
      </button>

      {message && <p>{message}</p>}

      <ul>
        {items.map((it) => (
          <li key={it.id}>
            {it.id}. {it.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
