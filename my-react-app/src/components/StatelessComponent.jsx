function StatelessComponent({ message }) {
    return (
        <div style={{ border: "2px dashed #999", padding: "10px", margin: "10px" }}>
            <h2>Stateless Component</h2>
            <p>{message}</p>
        </div>
    );
}

export default StatelessComponent;