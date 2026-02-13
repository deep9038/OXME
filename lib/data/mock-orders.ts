export interface MockOrder {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
  };
  date: string;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
}

export const MOCK_ORDERS: MockOrder[] = [
  {
    id: "ord-001",
    orderNumber: "OXME-2024-001",
    customer: {
      name: "John Smith",
      email: "john.smith@email.com",
    },
    date: "2024-01-15",
    total: 1299.99,
    status: "delivered",
    items: [
      { name: "Chronograph Rose Gold", quantity: 1, price: 1299.99 },
    ],
  },
  {
    id: "ord-002",
    orderNumber: "OXME-2024-002",
    customer: {
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
    },
    date: "2024-01-14",
    total: 649.98,
    status: "shipped",
    items: [
      { name: "Aviator Classic", quantity: 2, price: 324.99 },
    ],
  },
  {
    id: "ord-003",
    orderNumber: "OXME-2024-003",
    customer: {
      name: "Michael Brown",
      email: "m.brown@email.com",
    },
    date: "2024-01-14",
    total: 189.99,
    status: "processing",
    items: [
      { name: "Executive Leather Belt", quantity: 1, price: 189.99 },
    ],
  },
  {
    id: "ord-004",
    orderNumber: "OXME-2024-004",
    customer: {
      name: "Emily Davis",
      email: "emily.d@email.com",
    },
    date: "2024-01-13",
    total: 2499.97,
    status: "pending",
    items: [
      { name: "Minimal Obsidian", quantity: 1, price: 899.99 },
      { name: "Diver Midnight", quantity: 1, price: 1599.98 },
    ],
  },
  {
    id: "ord-005",
    orderNumber: "OXME-2024-005",
    customer: {
      name: "David Wilson",
      email: "d.wilson@email.com",
    },
    date: "2024-01-12",
    total: 524.98,
    status: "delivered",
    items: [
      { name: "Wayfarer Noir", quantity: 1, price: 275.00 },
      { name: "Reversible Dual Belt", quantity: 1, price: 249.98 },
    ],
  },
  {
    id: "ord-006",
    orderNumber: "OXME-2024-006",
    customer: {
      name: "Lisa Anderson",
      email: "lisa.a@email.com",
    },
    date: "2024-01-11",
    total: 899.99,
    status: "shipped",
    items: [
      { name: "Skeleton Gold Watch", quantity: 1, price: 899.99 },
    ],
  },
  {
    id: "ord-007",
    orderNumber: "OXME-2024-007",
    customer: {
      name: "James Taylor",
      email: "j.taylor@email.com",
    },
    date: "2024-01-10",
    total: 324.99,
    status: "cancelled",
    items: [
      { name: "Aviator Classic", quantity: 1, price: 324.99 },
    ],
  },
  {
    id: "ord-008",
    orderNumber: "OXME-2024-008",
    customer: {
      name: "Jennifer Martinez",
      email: "jen.m@email.com",
    },
    date: "2024-01-09",
    total: 1899.98,
    status: "delivered",
    items: [
      { name: "Chronograph Rose Gold", quantity: 1, price: 1299.99 },
      { name: "Executive Leather Belt", quantity: 1, price: 189.99 },
      { name: "Round Intellectual Glasses", quantity: 1, price: 410.00 },
    ],
  },
  {
    id: "ord-009",
    orderNumber: "OXME-2024-009",
    customer: {
      name: "Robert Lee",
      email: "r.lee@email.com",
    },
    date: "2024-01-08",
    total: 749.99,
    status: "delivered",
    items: [
      { name: "Diver Midnight", quantity: 1, price: 749.99 },
    ],
  },
  {
    id: "ord-010",
    orderNumber: "OXME-2024-010",
    customer: {
      name: "Amanda White",
      email: "a.white@email.com",
    },
    date: "2024-01-07",
    total: 464.98,
    status: "shipped",
    items: [
      { name: "Cat Eye Luxe", quantity: 1, price: 275.00 },
      { name: "Minimalist Black Belt", quantity: 1, price: 189.98 },
    ],
  },
  {
    id: "ord-011",
    orderNumber: "OXME-2024-011",
    customer: {
      name: "Christopher Garcia",
      email: "c.garcia@email.com",
    },
    date: "2024-01-06",
    total: 1599.98,
    status: "delivered",
    items: [
      { name: "Ultra-Thin Platinum", quantity: 1, price: 1599.98 },
    ],
  },
  {
    id: "ord-012",
    orderNumber: "OXME-2024-012",
    customer: {
      name: "Jessica Thomas",
      email: "j.thomas@email.com",
    },
    date: "2024-01-05",
    total: 650.00,
    status: "processing",
    items: [
      { name: "Geometric Edge Glasses", quantity: 2, price: 325.00 },
    ],
  },
];

// Helper functions
export function getRecentOrders(count: number = 5): MockOrder[] {
  return MOCK_ORDERS.slice(0, count);
}

export function getOrderStats() {
  const total = MOCK_ORDERS.reduce((sum, order) => sum + order.total, 0);
  const pending = MOCK_ORDERS.filter((o) => o.status === "pending").length;
  const processing = MOCK_ORDERS.filter((o) => o.status === "processing").length;
  const shipped = MOCK_ORDERS.filter((o) => o.status === "shipped").length;
  const delivered = MOCK_ORDERS.filter((o) => o.status === "delivered").length;
  const cancelled = MOCK_ORDERS.filter((o) => o.status === "cancelled").length;

  return {
    totalRevenue: total,
    totalOrders: MOCK_ORDERS.length,
    pending,
    processing,
    shipped,
    delivered,
    cancelled,
  };
}
