import { useState } from "react";

function StatefulComponent() {
    const [count, setCount] = useState(0);

    return (
        <div style={{ border: "2px solid #ccc", padding: "10px", margin: "10px" }}>
            <h2>Stateful Component</h2>
            <p>Лічильник: {count}</p>
            <button onClick={() => setCount(count + 1)}>Додати</button>
            <button onClick={() => setCount(count - 1)}>Відняти</button>
        </div>
    );
}

export default StatefulComponent;