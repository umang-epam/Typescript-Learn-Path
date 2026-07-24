interface Order {
    id: number;
    product: string;
    total: number;
    discount?: number; // Optional
}

function printOrder(order: Order): void {
    console.log(`Order #${order.id}`);
    console.log(`Product: ${order.product}`);
    console.log(`Total: ${order.total}`);

    if (order.discount !== undefined) {
        console.log(`Discount: ${order.discount}`);
    }
}

//  Valid
printOrder({
    id: 1,
    product: "Laptop",
    total: 80000
});

// Valid
printOrder({
    id: 2,
    product: "Phone",
    total: 50000,
    discount: 5000
});

//  Invalid
printOrder({
    id: 3,
    product: "Keyboard"
});