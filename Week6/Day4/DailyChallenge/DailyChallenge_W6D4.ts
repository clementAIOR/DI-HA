export {};

// Daily Challenge: Type Guard with Union Types

type User = {
  type: 'user';
  name: string;
  age: number;
};

type Product = {
  type: 'product';
  id: number;
  price: number;
};

type Order = {
  type: 'order';
  orderId: string;
  amount: number;
};

type Data = User | Product | Order;

// The type property is a discriminant: TypeScript narrows the union.
function handleData(data: Data[]): string[] {
  return data.map((item): string => {
    if (item === null || typeof item !== 'object') {
      return 'Unexpected data type.';
    }

    switch (item.type) {
      case 'user':
        return `Hello, ${item.name}! You are ${item.age} years old.`;
      case 'product':
        return `Product ID: ${item.id}, Price: $${item.price}`;
      case 'order':
        return `Order ID: ${item.orderId}, Amount: $${item.amount}`;
      default:
        return 'Unexpected data type.';
    }
  });
}

const mixedData: Data[] = [
  { type: 'user', name: 'Alice', age: 25 },
  { type: 'product', id: 101, price: 49.99 },
  { type: 'order', orderId: 'ORD-001', amount: 150 }
];

handleData(mixedData).forEach(message => console.log(message));

// Simulate unexpected external data to test the fallback.
const unexpected = { type: 'unknown' } as unknown as Data;
console.log(handleData([unexpected]));

// W6D4
