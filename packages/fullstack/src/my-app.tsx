import { useState } from "react";
import { createRoot } from 'react-dom/client';

 function App() {
  const [count, setCount] = useState(0);
    const fetchUser = async (id: number) => {
    // if (!confirm("Are you sure?")) return;
      console.log('call fetch')
    try {
      const response = await fetch(`/api/users/${id}`);
              console.log('response', response)
      if (response.ok) {
        console.log('response, response')
      }
    } catch (error) {
      // alert("Failed to delete user");
    }
  };
  const onFetchClick = () => {
    fetchUser(123)
  }

  return (
    <div>
      <h1>INDEX</h1>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={() => onFetchClick()}>FETCH</button>
    </div>
  );
}

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);