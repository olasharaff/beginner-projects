import React, { useState } from "react";

function Todo() {
  const [items, setItem] = useState([]);
  const [newItem, setNewItem] = useState("");

  const handleAdd = () => {
    setItem((items) => [
      ...items,
      { text: newItem, id: Math.floor(Math.random() * 10) },
    ]);
    setNewItem("")
  };

  const handleRemove=(id)=>{
    setItem((item)=>item.filter(t => t.id !== id) )
  }

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Enter new todo"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <ul className="todos-list">
        {items &&
          items.map(({ id, text }) => {
            return (
              <li className="todo" key={id}>
                <span>{text}</span>
                <button className="close" onClick={()=>handleRemove(id)}>
                  X
                </button>
              </li>
            );
          })}
      </ul>
      
    </div>
  );
}

export default Todo;
