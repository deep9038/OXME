import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  query,
  orderBy,
  where,
  limit,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const ORDERS_COLLECTION = "orders";

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    phone?: string;
  };
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    color?: string;
    engraving?: string;
  }[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Generate order number
function generateOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  return `OXME-${year}-${random}`;
}

// Get all orders
export async function getAllOrders(): Promise<Order[]> {
  const ordersRef = collection(db, ORDERS_COLLECTION);
  const q = query(ordersRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Order[];
}

// Get order by ID
export async function getOrderById(id: string): Promise<Order | null> {
  const docRef = doc(db, ORDERS_COLLECTION, id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  } as Order;
}

// Get orders by customer email
export async function getOrdersByCustomerEmail(
  email: string
): Promise<Order[]> {
  const ordersRef = collection(db, ORDERS_COLLECTION);
  const q = query(
    ordersRef,
    where("customer.email", "==", email),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Order[];
}

// Get recent orders
export async function getRecentOrders(count: number = 5): Promise<Order[]> {
  const ordersRef = collection(db, ORDERS_COLLECTION);
  const q = query(ordersRef, orderBy("createdAt", "desc"), limit(count));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Order[];
}

// Get orders by status
export async function getOrdersByStatus(
  status: Order["status"]
): Promise<Order[]> {
  const ordersRef = collection(db, ORDERS_COLLECTION);
  const q = query(
    ordersRef,
    where("status", "==", status),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Order[];
}

// Create new order
export async function createOrder(
  orderData: Omit<Order, "id" | "orderNumber" | "createdAt" | "updatedAt">
): Promise<string> {
  const ordersRef = collection(db, ORDERS_COLLECTION);

  const docRef = await addDoc(ordersRef, {
    ...orderData,
    orderNumber: generateOrderNumber(),
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });

  return docRef.id;
}

// Update order status
export async function updateOrderStatus(
  id: string,
  status: Order["status"]
): Promise<void> {
  const docRef = doc(db, ORDERS_COLLECTION, id);

  await updateDoc(docRef, {
    status,
    updatedAt: Timestamp.now(),
  });
}

// Get order statistics
export async function getOrderStats(): Promise<{
  totalOrders: number;
  totalRevenue: number;
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  cancelled: number;
}> {
  const orders = await getAllOrders();

  const stats = {
    totalOrders: orders.length,
    totalRevenue: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  };

  orders.forEach((order) => {
    stats.totalRevenue += order.total;
    stats[order.status]++;
  });

  return stats;
}
