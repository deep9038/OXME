import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import type { Product, ProductImage } from "@/lib/data/types";

const PRODUCTS_COLLECTION = "products";

// Get all products
export async function getAllProducts(): Promise<Product[]> {
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const q = query(productsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];
}

// Get product by ID
export async function getProductById(id: string): Promise<Product | null> {
  const docRef = doc(db, PRODUCTS_COLLECTION, id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  } as Product;
}

// Get product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const q = query(productsRef, where("slug", "==", slug));
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const doc = snapshot.docs[0];
  return {
    id: doc.id,
    ...doc.data(),
  } as Product;
}

// Get products by category
export async function getProductsByCategory(
  category: string
): Promise<Product[]> {
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const q = query(
    productsRef,
    where("category", "==", category),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];
}

// Get featured products
export async function getFeaturedProducts(): Promise<Product[]> {
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const q = query(productsRef, where("featured", "==", true));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Product[];
}

// Create new product
export async function createProduct(
  productData: Omit<Product, "id">
): Promise<string> {
  const productsRef = collection(db, PRODUCTS_COLLECTION);

  const docRef = await addDoc(productsRef, {
    ...productData,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });

  return docRef.id;
}

// Update product
export async function updateProduct(
  id: string,
  productData: Partial<Product>
): Promise<void> {
  const docRef = doc(db, PRODUCTS_COLLECTION, id);

  await updateDoc(docRef, {
    ...productData,
    updatedAt: Timestamp.now(),
  });
}

// Delete product
export async function deleteProduct(id: string): Promise<void> {
  const docRef = doc(db, PRODUCTS_COLLECTION, id);
  await deleteDoc(docRef);
}

// Upload product image to Firebase Storage
export async function uploadProductImage(
  file: File,
  productId?: string
): Promise<string> {
  const timestamp = Date.now();
  const fileName = `${timestamp}-${file.name}`;
  const path = productId
    ? `products/${productId}/${fileName}`
    : `products/temp/${fileName}`;

  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);

  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
}

// Upload multiple images
export async function uploadProductImages(
  files: File[],
  productId?: string
): Promise<ProductImage[]> {
  const uploadPromises = files.map(async (file) => {
    const url = await uploadProductImage(file, productId);
    return {
      src: url,
      alt: file.name.replace(/\.[^/.]+$/, ""), // Remove extension for alt
    };
  });

  return Promise.all(uploadPromises);
}

// Delete image from Storage
export async function deleteProductImage(imageUrl: string): Promise<void> {
  try {
    const storageRef = ref(storage, imageUrl);
    await deleteObject(storageRef);
  } catch (error) {
    console.error("Error deleting image:", error);
  }
}

// Get product count
export async function getProductCount(): Promise<number> {
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const snapshot = await getDocs(productsRef);
  return snapshot.size;
}

// Get product count by category
export async function getProductCountByCategory(): Promise<
  Record<string, number>
> {
  const products = await getAllProducts();

  return products.reduce(
    (acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
}
