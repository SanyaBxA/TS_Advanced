type Order={
    id: number;
    customer:string;
    items: string[];
    status:string;
};


const defaultOrder: Order = {
  id: 0,
  customer: "John",
  items: [],
  status: "pending"
};


function createOrder(customer:string, items:string[]):Order {
  return { ...defaultOrder, id: Date.now(), customer, items };
}

function updateOrder(order: Order, updates:Partial<Order>):Order {
  return { ...order, ...updates };
}


function getOrderSummary(order: Readonly<Order>): string {
  return `${order.customer} - ${order.status}: ${order.items.length} items`;
}

const newOrder = createOrder("Alice", ["Book", "Pen"]);
console.log("Created Order:", newOrder);


const updatedOrder = updateOrder(newOrder, { status: "shipped" });
console.log("Updated Order:", updatedOrder);


const summary = getOrderSummary(updatedOrder);
console.log("Order Summary:", summary);