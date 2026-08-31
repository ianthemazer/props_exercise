function InventoryItem({ name, price, quantity = 0 }) {
	return (
		<div>
			<h2>{name}</h2>
			<p>Price: ${price.toFixed(2)}</p>
			<p>Quantity: {quantity}</p>
			{quantity < 10 && <p style={{ color: 'red' }}>Low stock!</p>}
			{price > 100 && <p style={{ color: 'green' }}>High value item!</p>}
			{price * quantity > 1000 && <p style={{ color: 'blue' }}>Consider extra protection!</p>}
		</div>
	);
}
