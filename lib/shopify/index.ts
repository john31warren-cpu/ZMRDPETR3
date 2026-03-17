/**
 * Shopify stub – Shopify has been removed from this project.
 * All functions return empty/undefined. isShopifyConfigured() is always false.
 */

import { NextRequest, NextResponse } from "next/server";
import type { Cart, Collection, Menu, Page, Product } from "./types";

export function isShopifyConfigured(): boolean {
  return false;
}

export async function createCart(): Promise<Cart> {
  throw new Error("Shopify is not configured");
}

export async function addToCart(
  _lines: { merchandiseId: string; quantity: number }[]
): Promise<Cart> {
  throw new Error("Shopify is not configured");
}

export async function removeFromCart(_lineIds: string[]): Promise<Cart> {
  throw new Error("Shopify is not configured");
}

export async function updateCart(
  _lines: { id: string; merchandiseId: string; quantity: number }[]
): Promise<Cart> {
  throw new Error("Shopify is not configured");
}

export async function getCart(): Promise<Cart | undefined> {
  return undefined;
}

export async function getCollection(_handle: string): Promise<Collection | undefined> {
  return undefined;
}

export async function getCollectionProducts(_opts: {
  collection: string;
  reverse?: boolean;
  sortKey?: string;
}): Promise<Product[]> {
  return [];
}

export async function getCollections(): Promise<Collection[]> {
  return [
    {
      handle: "",
      title: "All",
      description: "All products",
      seo: { title: "All", description: "All products" },
      path: "/search",
      updatedAt: new Date().toISOString(),
    },
  ];
}

export async function getMenu(_handle: string): Promise<Menu[]> {
  return [];
}

export async function getPage(_handle: string): Promise<Page | null> {
  return null;
}

export async function getPages(): Promise<Page[]> {
  return [];
}

export async function getProduct(_handle: string): Promise<Product | undefined> {
  return undefined;
}

export async function getProductRecommendations(
  _productId: string
): Promise<Product[]> {
  return [];
}

export async function getProducts(_opts?: {
  query?: string;
  reverse?: boolean;
  sortKey?: string;
}): Promise<Product[]> {
  return [];
}

export async function revalidate(_req: NextRequest): Promise<NextResponse> {
  return NextResponse.json({ status: 200 });
}
