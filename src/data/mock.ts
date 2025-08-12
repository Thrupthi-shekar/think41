export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

export type Order = {
  id: string;
  userId: string;
  number: string;
  date: string; // ISO
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: OrderItem[];
};

export const users: User[] = [
  { id: 'u1', name: 'Alice Johnson', email: 'alice@example.com', phone: '+1 555-0101' },
  { id: 'u2', name: 'Bob Smith', email: 'bob@example.com', phone: '+1 555-0102' },
  { id: 'u3', name: 'Carol Davis', email: 'carol@example.com', phone: '+1 555-0103' },
  { id: 'u4', name: 'David Lee', email: 'david@example.com', phone: '+1 555-0104' },
  { id: 'u5', name: 'Emma Wilson', email: 'emma@example.com', phone: '+1 555-0105' },
];

const itemsCatalog: OrderItem[] = [
  { id: 'i1', name: 'Wireless Mouse', price: 29.99, qty: 1 },
  { id: 'i2', name: 'Mechanical Keyboard', price: 89.0, qty: 1 },
  { id: 'i3', name: 'USB-C Hub', price: 39.5, qty: 1 },
  { id: 'i4', name: 'Noise Cancelling Headphones', price: 199.99, qty: 1 },
  { id: 'i5', name: 'Webcam 1080p', price: 49.0, qty: 1 },
];

function sampleItems(): OrderItem[] {
  const pool = [...itemsCatalog];
  const count = Math.floor(Math.random() * 3) + 2; // 2-4 items
  const picked: OrderItem[] = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    const base = pool.splice(idx, 1)[0];
    picked.push({ ...base, qty: Math.floor(Math.random() * 3) + 1 });
  }
  return picked;
}

function totalOf(items: OrderItem[]) {
  return Number(items.reduce((s, it) => s + it.price * it.qty, 0).toFixed(2));
}

function makeOrder(id: string, userId: string, n: number): Order {
  const items = sampleItems();
  return {
    id,
    userId,
    number: `ORD-${n.toString().padStart(5, '0')}`,
    date: new Date(Date.now() - n * 86400000).toISOString(),
    status: (['Pending', 'Shipped', 'Delivered'] as const)[n % 3],
    total: totalOf(items),
    items,
  };
}

export const orders: Order[] = [
  makeOrder('o1', 'u1', 1),
  makeOrder('o2', 'u1', 3),
  makeOrder('o3', 'u2', 2),
  makeOrder('o4', 'u2', 6),
  makeOrder('o5', 'u3', 4),
  makeOrder('o6', 'u4', 5),
  makeOrder('o7', 'u5', 7),
];
