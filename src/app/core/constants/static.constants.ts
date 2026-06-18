type ShopRouteParamKeys = 'audience' | 'category' | 'q' | 'tag' | 'brand';

export type ShopParams = { [key in ShopRouteParamKeys]?: string | string[] };

type Nav_Options = {
  label: string;
  route: string;
  queryParameters?: ShopParams;
  submenu?: {
    label: string;
    route: string;
    pathParameters?: string[];
    queryParameters?: ShopParams;
    description: string;
  }[];
};

export const NAV_OPTIONS: Nav_Options[] = [
  {
    label: 'Shop',
    route: '/shop',
    submenu: [
      {
        label: "Men's clothes",
        route: '/shop',
        queryParameters: { audience: 'men' },
        pathParameters: ['fashion'],
        description: "Explore premium men's fashion with modern fits and timeless designs.",
      },
      {
        label: "Women's clothes",
        route: '/shop',
        queryParameters: { audience: 'women' },
        pathParameters: ['fashion'],
        description: 'Discover elegant and trendy styles curated for every occasion.',
      },
      {
        label: 'Bags and shoes',
        route: '/shop',
        queryParameters: { category: ['bags', 'shoes'] },
        pathParameters: ['fashion'],
        description: 'Complete your look with stylish footwear and statement accessories.',
      },
      {
        label: 'Electronics',
        route: '/shop',
        pathParameters: ['electronics'],
        description: 'Latest gadgets, smart devices, and must-have tech essentials.',
      },
      {
        label: 'Watches',
        route: '/shop',
        pathParameters: ['fashion', 'watches'],
        description: 'Classic and smart watches crafted for style and precision.',
      },
      {
        label: 'Vehicles',
        route: '/shop',
        pathParameters: ['automotive'],
        description: 'Browse a range of vehicles designed for performance and reliability.',
      },
      {
        label: 'Groceries',
        route: '/shop',
        pathParameters: ['groceries'],
        description: 'Fresh and quality daily essentials delivered to your doorstep.',
      },
      {
        label: 'Jewelry',
        route: '/shop',
        pathParameters: ['fashion', 'jewellery'],
        description: 'Timeless jewellery pieces to elevate your elegance and charm.',
      },
      {
        label: 'Furniture and home accessories',
        route: '/shop',
        pathParameters: ['home-furniture'],
        description: 'Modern furniture and décor to transform your living spaces.',
      },
      {
        label: 'Beauty and fragrances',
        route: '/shop',
        pathParameters: ['beauty-fragrances-personal-care'],
        description: 'Premium beauty products and fragrances for your personal care.',
      },
    ],
  },
  // { label: 'On Sale', route: '/sale' },
  { label: 'Collections', route: '/collections' },
  { label: 'New Arrivals', route: '/shop', queryParameters: { tag: 'new-arrivals' } },
  { label: 'Brands', route: '/brands' },
];

export const HERO_DATA = [
  {
    title: 'FIND CLOTHES THAT MATCHES YOUR STYLE',
    description:
      'Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.',
    image:
      'https://res.cloudinary.com/dviatbjkl/image/upload/v1/media/header-homepage-1.png?_a=BAMAABUs0',
    button: {
      type: 'primary',
      label: 'Shop Now',
      route: '/shop/fashion', // Both men and women
    },
    stats: [
      {
        title: 20,
        label: 'International Brands',
      },
      {
        title: 1500,
        label: 'High-Quality Products',
      },
      {
        title: 30000,
        label: 'Happy Customers',
      },
    ],
    brands: [
      {
        name: 'Prada',
        image:
          'https://res.cloudinary.com/dviatbjkl/image/upload/v1/media/Prada-1.svg?_a=BAMAABUs0',
        link: '/shop',
        queryParams: { brand: 'prada' },
      },
      {
        name: 'Calvin Klein',
        image:
          'https://res.cloudinary.com/dviatbjkl/image/upload/v1/media/Calvin%20Klein-2.svg?_a=BAMAABUs0',
        link: '/shop',
        queryParams: { brand: 'calvin-klein' },
      },
      {
        name: 'Gucci',
        image:
          'https://res.cloudinary.com/dviatbjkl/image/upload/v1/media/Gucci-2.svg?_a=BAMAABUs0',
        link: '/shop',
        queryParams: { brand: 'gucci' },
      },
      {
        name: 'Zara',
        image:
          'https://res.cloudinary.com/dviatbjkl/image/upload/v1/media/zara-logo-1.svg?_a=BAMAABUs0',
        link: '/shop',
        queryParams: { brand: 'zara' },
      },
    ],
  },
  // {
  //   title: "DISCOVER BEAUTY & FRAGRANCES THAT DEFINE YOUR STYLE",
  //   description: "Discover premium beauty essentials and signature fragrances designed to enhance your natural glow and express your unique style.",
  //   image: "http://localhost:3000/api/media/file/Beauty%20%26%20Fragrance.png",
  //   button: {
  //     type: 'primary',
  //     label: 'Shop Now',
  //     route: '/shop#style-beauty-fragrances'
  //   },
  //   stats: [
  //     {
  //       title: 150,
  //       label: "International Beauty Brands"
  //     },
  //     {
  //       title: 1200,
  //       label: "Premium Beauty Products"
  //     },
  //     {
  //       title: 18000,
  //       label: "Satisfied Customers"
  //     }
  //   ],
  //   brands: [
  //     {
  //       name: "Dior",
  //       image: "http://localhost:3000/api/media/file/Dior.svg"
  //     },
  //     {
  //       name: "Chanel",
  //       image: "http://localhost:3000/api/media/file/Chanel.svg"
  //     },
  //     {
  //       name: "Dolce & Gabbana",
  //       image: "http://localhost:3000/api/media/file/dolce-and-gabbana.svg"
  //     }
  //   ]
  // }
];

export const FOOTER_DATA = {
  quickLinks: [
    {
      title: 'Company',
      links: [
        { label: 'About', link: '/about' },
        { label: 'Features', link: '/features' },
        { label: 'Works', link: '/works' },
        { label: 'Career', link: '#' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Customer Support', link: '#' },
        { label: 'Delivery Details', link: '#' },
        { label: 'Terms & Conditions', link: '#' },
        { label: 'Privacy Policy', link: '#' },
      ],
    },
    {
      title: 'FAQ',
      links: [
        { label: 'Account', link: '#' },
        { label: 'Manage Deliveries', link: '#' },
        { label: 'Orders', link: '#' },
        { label: 'Payments', link: '#' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Free eBooks', link: '#' },
        { label: 'Development Tutorial', link: '#' },
        { label: 'How to - Blog', link: '#' },
        { label: 'Youtube Playlist', link: '#' },
      ],
    },
  ],
  social: [
    {
      title: 'Twitter',
      logo: `<svg xmlns="http://www.w3.org/2000/svg" class="size-4 md:size-5" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m3 21l7.548-7.548M21 3l-7.548 7.548m0 0L8 3H3l7.548 10.452m2.904-2.904L21 21h-5l-5.452-7.548"/></svg>`,
      link: '#',
    },
    {
      title: 'Facebook',
      logo: `<svg xmlns="http://www.w3.org/2000/svg" class="size-4 md:size-5" viewBox="0 0 24 24"><path fill="currentColor" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"/></svg>`,
      link: '#',
    },
    {
      title: 'Instagram',
      logo: `<svg xmlns="http://www.w3.org/2000/svg" class="size-4 md:size-5" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M12 1.734c-2.788 0-3.138.012-4.233.062c-1.092.05-1.839.223-2.492.477a5 5 0 0 0-1.818 1.184a5 5 0 0 0-1.184 1.818c-.254.653-.427 1.4-.477 2.492c-.05 1.095-.062 1.445-.062 4.233s.012 3.138.062 4.233c.05 1.092.223 1.839.477 2.492a5 5 0 0 0 1.184 1.818a5 5 0 0 0 1.818 1.184c.653.254 1.4.427 2.492.477c1.095.05 1.445.062 4.233.062s3.138-.012 4.233-.062c1.092-.05 1.839-.223 2.492-.477c.675-.262 1.247-.613 1.818-1.184s.922-1.143 1.184-1.818c.254-.653.427-1.4.477-2.492c.05-1.095.062-1.445.062-4.233s-.012-3.138-.062-4.233c-.05-1.092-.223-1.839-.477-2.492a5 5 0 0 0-1.184-1.818a5 5 0 0 0-1.818-1.184c-.653-.254-1.4-.427-2.492-.477c-1.095-.05-1.445-.062-4.233-.062m0 1.85c2.741 0 3.066.01 4.148.06c1.001.045 1.545.213 1.907.353c.479.186.82.409 1.18.768s.582.701.768 1.18c.14.362.308.906.353 1.907c.05 1.082.06 1.407.06 4.148s-.01 3.066-.06 4.148c-.045 1.001-.213 1.545-.353 1.907c-.186.479-.409.82-.768 1.18s-.701.582-1.18.768c-.362.14-.906.308-1.907.353c-1.082.05-1.407.06-4.148.06s-3.066-.01-4.148-.06c-1.001-.045-1.545-.213-1.907-.353c-.479-.186-.82-.409-1.18-.768s-.582-.701-.768-1.18c-.14-.362-.308-.906-.353-1.907c-.05-1.082-.06-1.407-.06-4.148s.01-3.066.06-4.148c.045-1.001.213-1.545.353-1.907a3.2 3.2 0 0 1 .768-1.18c.36-.36.701-.582 1.18-.768c.362-.14.906-.308 1.907-.353c1.082-.05 1.407-.06 4.148-.06M6.728 12a5.272 5.272 0 1 1 10.544 0a5.272 5.272 0 0 1-10.544 0M12 15.422a3.422 3.422 0 1 1 0-6.844a3.422 3.422 0 0 1 0 6.844m5.48-7.67a1.232 1.232 0 1 0 0-2.464a1.232 1.232 0 0 0 0 2.464" clip-rule="evenodd"/></svg>`,
      link: '#',
    },
  ],
};
