// Catalog types. Products and categories are stored in the database and managed
// from the admin dashboard (/admin → Products / Categories).
// The server reads prices from the database when it creates an order.

export interface Category {
  id: string
  label: string
  singular: string
  blurb: string
}

export interface Product {
  id: string
  category: string
  name: string
  tagline: string
  description: string
  price: number
  mrp?: number
  sizes?: Array<string>
  images: Array<string> // first image is the main one; 1–5 images
}
