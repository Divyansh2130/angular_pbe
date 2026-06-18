import {
  ProductDetails as ProductDetailsModel,
  VariantSummary,
} from './models/product-details.model';
import { MockReview } from './components/reviews-section/reviews-section';

export const MOCK_PRODUCT: ProductDetailsModel = {
  id: '69bc1863333bf921872788ae',
  title: 'Oppo A57',
  slug: 'oppo-a57',
  description: {
    root: {
      type: 'root',
      children: [
        {
          type: 'paragraph',
          version: 1,
          children: [
            {
              type: 'text',
              text: 'The Oppo A57 is a mid-range smartphone known for its sleek design and capable features. It offers a balance of performance and affordability, making it a popular choice.',
              version: 1,
            },
          ],
          direction: null,
          format: '',
          indent: 0,
        },
      ],
      direction: null,
      format: '',
      indent: 0,
      version: 1,
    },
  },
  thumbnail: {
    url: 'http://localhost:3000/api/media/file/thumbnail-373.webp',
    alt: 'Oppo A57-product-thumbnail',
  },
  category: {
    title: 'Smartphones',
    slug: 'smartphones',
  },
  brand: {
    title: 'Oppo',
    slug: 'oppo',
  },
  audience: [],
  tags: ['smartphones', 'oppo'],
  ratingAverage: 3.94,
  ratingCount: 350,
  attributes: {
    material: null,
    warranty: 'Lifetime warranty',
    weight: '5 kg',
    dimensions: '7.2 x 10.74 x 23.68 cm',
    screen_size: null,
    author: null,
    language: null,
    isbn: null,
    expiryDate: null,
  },
  variants: [
    {
      sku: 'oppo-a57-64gb-4gb',
      price: 249.99,
      discount: {
        type: null,
        value: null,
      },
      attributes: {
        color: null,
        size: null,
        storage: '64GB',
        ram: '4GB',
        flavor: null,
        model: null,
        format: null,
        volume: null,
      },
      inventory: {
        type: 'single',
        stock: 50,
        sizes: [],
      },
      images: [
        {
          url: 'http://localhost:3000/api/media/file/1-335.webp',
          alt: 'Oppo A57-product-image',
        },
        {
          url: 'http://localhost:3000/api/media/file/2-174.webp',
          alt: 'Oppo A57-product-image',
        },
        {
          url: 'http://localhost:3000/api/media/file/3-161.webp',
          alt: 'Oppo A57-product-image',
        },
      ],
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 1,
              children: [
                {
                  type: 'text',
                  text: '64GB storage with 4GB RAM.',
                  version: 1,
                },
              ],
              direction: null,
              format: '',
              indent: 0,
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 1,
        },
      },
    },
    {
      sku: 'oppo-a57-128gb-4gb',
      price: 279.99,
      discount: {
        type: null,
        value: null,
      },
      attributes: {
        color: null,
        size: null,
        storage: '128GB',
        ram: '4GB',
        flavor: null,
        model: null,
        format: null,
        volume: null,
      },
      inventory: {
        type: 'single',
        stock: 50,
        sizes: [],
      },
      images: [
        {
          url: 'http://localhost:3000/api/media/file/1-336.webp',
          alt: 'Oppo A57-product-image',
        },
        {
          url: 'http://localhost:3000/api/media/file/2-175.webp',
          alt: 'Oppo A57-product-image',
        },
        {
          url: 'http://localhost:3000/api/media/file/3-162.webp',
          alt: 'Oppo A57-product-image',
        },
      ],
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 1,
              children: [
                {
                  type: 'text',
                  text: '128GB storage with 4GB RAM.',
                  version: 1,
                },
              ],
              direction: null,
              format: '',
              indent: 0,
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 1,
        },
      },
    },
    {
      sku: 'oppo-a57-128gb-6gb',
      price: 309.99,
      discount: {
        type: null,
        value: null,
      },
      attributes: {
        color: null,
        size: null,
        storage: '128GB',
        ram: '6GB',
        flavor: null,
        model: null,
        format: null,
        volume: null,
      },
      inventory: {
        type: 'single',
        stock: 50,
        sizes: [],
      },
      images: [
        {
          url: 'http://localhost:3000/api/media/file/1-337.webp',
          alt: 'Oppo A57-product-image',
        },
        {
          url: 'http://localhost:3000/api/media/file/2-176.webp',
          alt: 'Oppo A57-product-image',
        },
        {
          url: 'http://localhost:3000/api/media/file/3-163.webp',
          alt: 'Oppo A57-product-image',
        },
      ],
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 1,
              children: [
                {
                  type: 'text',
                  text: '128GB storage with 6GB RAM.',
                  version: 1,
                },
              ],
              direction: null,
              format: '',
              indent: 0,
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 1,
        },
      },
    },
  ],
};

export const MOCK_REVIEWS: MockReview[] = [
  {
    author: 'Aarav S.',
    rating: 5,
    date: 'March 12, 2026',
    title: 'Best basic tee I own',
    body: 'The fabric weight is perfect — substantial without feeling heavy. Fit is true to size and it has held up beautifully through 20+ washes.',
  },
  {
    author: 'Priya M.',
    rating: 4,
    date: 'February 28, 2026',
    title: 'Great quality',
    body: 'Soft, well-stitched, and the neckline keeps its shape. Knocked one star because the beige runs slightly small.',
  },
  {
    author: 'Diego R.',
    rating: 5,
    date: 'February 5, 2026',
    title: 'Wardrobe staple',
    body: 'Bought three in different colors. Honestly the only tees I reach for now. Worth every cent.',
  },
];

export function pickDefaultVariant(variants: VariantSummary[]): VariantSummary {
  const inStock = variants.find((v) =>
    v.inventory.type === 'single'
      ? (v.inventory.stock ?? 0) > 0
      : (v.inventory.sizes ?? []).some((s) => s.stock > 0),
  );
  return inStock ?? variants[0];
}
