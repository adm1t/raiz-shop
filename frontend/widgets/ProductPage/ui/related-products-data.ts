export interface ProductCardData {
  images: string[]
  name: string
  price: number
  link: string
}

export const PRODUCT_CARDS: ProductCardData[] = [
  {
    images: ['/images/product-01.webp', '/images/product-02.webp', '/images/product-03.webp'],
    name: 'штаны 010',
    price: 33000,
    link: '/product/1',
  },
  {
    images: ['/images/product-02.webp', '/images/product-01.webp', '/images/product-03.webp'],
    name: 'штаны 011',
    price: 28000,
    link: '/product/2',
  },
  {
    images: ['/images/product-03.webp', '/images/product-02.webp', '/images/product-01.webp'],
    name: 'штаны 012',
    price: 35000,
    link: '/product/3',
  },
  {
    images: ['/images/product-01.webp', '/images/product-03.webp', '/images/product-02.webp'],
    name: 'штаны 013',
    price: 31000,
    link: '/product/4',
  },
  {
    images: ['/images/product-02.webp', '/images/product-03.webp', '/images/product-01.webp'],
    name: 'штаны 014',
    price: 29000,
    link: '/product/5',
  },
  {
    images: ['/images/product-03.webp', '/images/product-01.webp', '/images/product-02.webp'],
    name: 'штаны 015',
    price: 34000,
    link: '/product/6',
  },
  {
    images: ['/images/product-01.webp', '/images/product-02.webp', '/images/product-03.webp'],
    name: 'штаны 016',
    price: 32000,
    link: '/product/7',
  },
]
