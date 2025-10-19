// This file contains all the product data for the SoleMates store.
// To add, edit, or remove a product, you just need to modify this array.

const ALL_PRODUCTS = [
    {
        id: '1',
        name: 'AirMax Pro Runner',
        price: 99.99,
        originalPrice: 129.99,
        image: 'https://placehold.co/600x400/313131/FFFFFF?text=AirMax',
        imageGallery: [
            'https://placehold.co/600x400/313131/FFFFFF?text=AirMax',
            'https://placehold.co/600x400/313131/FFFFFF?text=Side',
            'https://placehold.co/600x400/313131/FFFFFF?text=Sole',
            'https://placehold.co/600x400/313131/FFFFFF?text=Heel'
        ],
        category: 'running',
        brand: 'nike',
        featured: true,
        tag: 'SALE',
        description: "Experience the pinnacle of responsive cushioning with the AirMax Pro Runner. Designed for both everyday joggers and elite athletes, this shoe features a lightweight FlyKnit upper for breathability and a full-length Max Air unit for unparalleled comfort and impact absorption.",
        sizes: [
            { size: 8, stock: 5 },
            { size: 8.5, stock: 0 },
            { size: 9, stock: 10 },
            { size: 9.5, stock: 8 },
            { size: 10, stock: 0 },
            { size: 10.5, stock: 12 },
            { size: 11, stock: 7 },
            { size: 12, stock: 3 }
        ]
    },
    {
        id: '2',
        name: 'Air Zoom Pegasus',
        price: 120.00,
        image: 'https://placehold.co/600x400/313131/FFFFFF?text=Pegasus',
        imageGallery: [
            'https://placehold.co/600x400/313131/FFFFFF?text=Pegasus',
            'https://placehold.co/600x400/313131/FFFFFF?text=Side',
            'https://placehold.co/600x400/313131/FFFFFF?text=Sole',
            'https://placehold.co/600x400/313131/FFFFFF?text=Heel'
        ],
        category: 'running',
        brand: 'nike',
        featured: true,
        tag: 'NEW',
        description: "A workhorse with wings, the Air Zoom Pegasus returns to give your run a responsive boost. It's the same trusted silhouette you love, now updated for more pop and energy return with every stride. Perfect for long runs and tempo workouts.",
        sizes: [
            { size: 7, stock: 10 },
            { size: 8, stock: 15 },
            { size: 8.5, stock: 12 },
            { size: 9, stock: 0 },
            { size: 9.5, stock: 8 },
            { size: 10, stock: 5 },
            { size: 11, stock: 2 }
        ]
    },
    {
        id: '3',
        name: 'Retro Runner OG',
        price: 72.00,
        originalPrice: 120.00,
        image: 'https://placehold.co/600x400/313131/FFFFFF?text=Retro',
        imageGallery: [
            'https://placehold.co/600x400/313131/FFFFFF?text=Retro',
            'https://placehold.co/600x400/313131/FFFFFF?text=Side',
            'https://placehold.co/600x400/313131/FFFFFF?text=Sole',
        ],
        category: 'running',
        brand: 'adidas',
        featured: false,
        tag: 'SALE',
        description: "Throw it back with the Retro Runner OG. This classic silhouette combines vintage styling with modern comfort. A suede and nylon upper provides a premium look, while the EVA midsole offers lightweight cushioning for all-day wear.",
        sizes: [
            { size: 9, stock: 10 },
            { size: 9.5, stock: 8 },
            { size: 10, stock: 12 },
            { size: 10.5, stock: 5 },
            { size: 11, stock: 0 },
            { size: 12, stock: 7 },
            { size: 13, stock: 3 }
        ]
    },
    {
        id: '4',
        name: 'Urban Walkers',
        price: 79.99,
        image: 'https://placehold.co/600x400/7d7d7d/FFFFFF?text=Urban',
        imageGallery: [
            'https://placehold.co/600x400/7d7d7d/FFFFFF?text=Urban',
            'https://placehold.co/600x400/7d7d7d/FFFFFF?text=Side',
            'https://placehold.co/600x400/7d7d7d/FFFFFF?text=Top'
        ],
        category: 'casual',
        brand: 'puma',
        featured: true,
        tag: null,
        description: "Navigate the city streets in style with the Urban Walkers. A sleek, minimalist design pairs perfectly with any casual outfit. The soft leather upper and cushioned footbed ensure you stay comfortable from your morning commute to your evening stroll.",
        sizes: [
            { size: 8, stock: 10 },
            { size: 8.5, stock: 5 },
            { size: 9, stock: 8 },
            { size: 10, stock: 0 },
            { size: 11.5, stock: 12 }
        ]
    },
    {
        id: '5',
        name: 'Court Dominators',
        price: 119.99,
        image: 'https://placehold.co/600x400/9b59b6/FFFFFF?text=Court',
        imageGallery: [
            'https://placehold.co/600x400/9b59b6/FFFFFF?text=Court',
            'https://placehold.co/600x400/9b59b6/FFFFFF?text=Grip',
            'https://placehold.co/600x400/9b59b6/FFFFFF?text=Action'
        ],
        category: 'athletic',
        brand: 'adidas',
        featured: false,
        tag: 'NEW',
        description: "Own the paint with the Court Dominators. Built for power and stability, these basketball shoes feature a mid-cut design for ankle support and a herringbone outsole for superior grip during quick cuts and pivots. The responsive Bounce midsole keeps you energized for all four quarters.",
        sizes: [
            { size: 10, stock: 10 },
            { size: 10.5, stock: 8 },
            { size: 11, stock: 5 },
            { size: 12, stock: 0 },
            { size: 13, stock: 3 },
            { size: 14, stock: 2 }
        ]
    },
    {
        id: '6',
        name: 'Executive Oxfords',
        price: 89.99,
        image: 'https://placehold.co/600x400/34495e/FFFFFF?text=Oxfords',
        imageGallery: [
            'https://placehold.co/600x400/34495e/FFFFFF?text=Oxfords',
            'https://placehold.co/600x400/34495e/FFFFFF?text=Detail',
            'https://placehold.co/600x400/34495e/FFFFFF?text=Sole'
        ],
        category: 'formal',
        brand: 'nike', // Note: Brand might be odd, kept as original
        featured: false,
        tag: null,
        description: "Make a statement in the boardroom with the Executive Oxfords. Crafted from premium full-grain leather, these shoes offer a timeless, sophisticated look. A hidden Nike Air unit in the heel provides surprising comfort for a dress shoe.",
        sizes: [
            { size: 9, stock: 10 },
            { size: 9.5, stock: 0 },
            { size: 10, stock: 8 },
            { size: 10.5, stock: 5 },
            { size: 11, stock: 3 }
        ]
    },
    {
        id: '7',
        name: 'Ultraboost 22',
        price: 180.00,
        image: 'https://placehold.co/600x400/2c3e50/FFFFFF?text=Ultraboost',
        imageGallery: [
            'https://placehold.co/600x400/2c3e50/FFFFFF?text=Ultraboost',
            'https://placehold.co/600x400/2c3e50/FFFFFF?text=Knit',
            'https://placehold.co/600x400/2c3e50/FFFFFF?text=Boost'
        ],
        category: 'running',
        brand: 'adidas',
        featured: false,
        tag: null,
        description: "Feel the energy. The Ultraboost 22 provides incredible energy return, thanks to the legendary Boost midsole. The Primeknit upper hugs your foot for a sock-like fit, providing support and flexibility where you need it most.",
        sizes: [
            { size: 8, stock: 10 },
            { size: 8.5, stock: 5 },
            { size: 9, stock: 8 },
            { size: 9.5, stock: 0 },
            { size: 10, stock: 12 },
            { size: 10.5, stock: 7 },
            { size: 11, stock: 3 },
            { size: 12, stock: 0 }
        ]
    },
    {
        id: '8',
        name: 'Classic Leather',
        price: 72.00,
        originalPrice: 90.00,
        image: 'https://placehold.co/600x400/ecf0f1/2c3e50?text=Classic',
        imageGallery: [
            'https://placehold.co/600x400/ecf0f1/2c3e50?text=Classic',
            'https://placehold.co/600x400/ecf0f1/2c3e50?text=Side'
        ],
        category: 'casual',
        brand: 'puma',
        featured: false,
        tag: 'SALE',
        description: "Timeless style that never fades. The Puma Classic Leather features a soft garment leather upper for an instantly comfortable fit. Its clean, simple design has made it a style staple for decades.",
        sizes: [
            { size: 7, stock: 10 },
            { size: 8, stock: 15 },
            { size: 9, stock: 0 },
            { size: 10, stock: 12 },
            { size: 11, stock: 8 },
            { size: 12, stock: 5 }
        ]
    },
    {
        id: '9',
        name: 'FuelCell Rebel',
        price: 130.00,
        image: 'https://placehold.co/600x400/e74c3c/FFFFFF?text=FuelCell',
        imageGallery: [
            'https://placehold.co/600x400/e74c3c/FFFFFF?text=FuelCell',
            'https://placehold.co/600x400/e74c3c/FFFFFF?text=Upper',
            'https://placehold.co/600x400/e74c3c/FFFFFF?text=Sole'
        ],
        category: 'running',
        brand: 'nike', // Note: Brand might be odd, kept as original
        featured: true,
        tag: null,
        description: "Unleash your speed with the FuelCell Rebel. This shoe is built for your fastest runs, with a high-rebound FuelCell foam that delivers a propulsive feel to help drive you forward. The engineered mesh upper is breathable and lightweight.",
        sizes: [
            { size: 8.5, stock: 10 },
            { size: 9, stock: 8 },
            { size: 9.5, stock: 0 },
            { size: 10, stock: 12 },
            { size: 10.5, stock: 5 },
            { size: 11, stock: 3 }
        ]
    },
    {
        id: '10',
        name: 'RS-X Puzzle',
        price: 88.00,
        originalPrice: 110.00,
        image: 'https://placehold.co/600x400/f1c40f/FFFFFF?text=RS-X',
        imageGallery: [
            'https://placehold.co/600x400/f1c40f/FFFFFF?text=RS-X',
            'https://placehold.co/600x400/f1c40f/FFFFFF?text=Heel',
            'https://placehold.co/600x400/f1c40f/FFFFFF?text=Top'
        ],
        category: 'casual',
        brand: 'puma',
        featured: false,
        tag: 'SALE',
        description: "A chunky, retro-futuristic design, the RS-X Puzzle is all about bold style. With its bulky silhouette, vibrant color pops, and comfortable cushioning, it's a statement-maker for any sneakerhead.",
        sizes: [
            { size: 8, stock: 10 },
            { size: 9, stock: 0 },
            { size: 10, stock: 12 },
            { size: 11, stock: 8 }
        ]
    },
    {
        id: '11',
        name: 'Club C 85 Vintage',
        price: 75.00,
        image: 'https://placehold.co/600x400/bdc3c7/2c3e50?text=Club%20C',
        imageGallery: [
            'https://placehold.co/600x400/bdc3c7/2c3e50?text=Club%20C',
            'https://placehold.co/600x400/bdc3c7/2c3e50?text=Vintage'
        ],
        category: 'casual',
        brand: 'puma', // Note: Brand might be odd, kept as original
        featured: true,
        tag: null,
        description: "Clean, minimalist tennis style. The Club C 85 Vintage keeps it old-school with a soft leather upper and a simple, versatile design. The vintage details and terry cloth lining add to its authentic, throwback appeal.",
        sizes: [
            { size: 7.5, stock: 10 },
            { size: 8, stock: 8 },
            { size: 8.5, stock: 5 },
            { size: 9, stock: 0 },
            { size: 9.5, stock: 12 },
            { size: 10, stock: 7 }
        ]
    },
    {
        id: '12',
        name: 'Trail Blaze Pro',
        price: 105.00,
        originalPrice: 150.00,
        image: 'https://placehold.co/600x400/27ae60/FFFFFF?text=Blaze',
        imageGallery: [
            'https://placehold.co/600x400/27ae60/FFFFFF?text=Blaze',
            'https://placehold.co/600x400/27ae60/FFFFFF?text=Lugs',
            'https://placehold.co/600x400/27ae60/FFFFFF?text=Heel'
        ],
        category: 'athletic',
        brand: 'adidas',
        featured: false,
        tag: 'SALE',
        description: "Conquer any terrain with the Trail Blaze Pro. A rugged outsole with deep lugs provides exceptional traction on wet and uneven surfaces. The GORE-TEX lining ensures your feet stay dry, while the lightweight midsole keeps you comfortable on long hikes.",
        sizes: [
            { size: 9, stock: 10 },
            { size: 9.5, stock: 8 },
            { size: 10, stock: 12 },
            { size: 10.5, stock: 0 },
            { size: 11, stock: 5 },
            { size: 12, stock: 7 },
            { size: 13, stock: 3 }
        ]
    },
    {
        id: '13',
        name: 'City Slickers',
        price: 71.25,
        originalPrice: 95.00,
        image: 'https://placehold.co/600x400/7f8c8d/FFFFFF?text=Slickers',
        imageGallery: [
            'https://placehold.co/600x400/7f8c8d/FFFFFF?text=Slickers'
        ],
        category: 'casual',
        brand: 'nike',
        featured: false,
        tag: 'SALE',
        description: "Effortless style for the urban explorer. The City Slickers feature a clean, low-profile design with a durable canvas upper. They're lightweight, comfortable, and versatile enough to pair with anything in your wardrobe.",
        sizes: [
            { size: 8, stock: 10 },
            { size: 8.5, stock: 5 },
            { size: 9, stock: 8 },
            { size: 9.5, stock: 0 },
            { size: 10, stock: 12 },
            { size: 11, stock: 7 }
        ]
    },
    {
        id: '14',
        name: 'Classic Canvas',
        price: 40.00,
        originalPrice: 80.00,
        image: 'https://placehold.co/600x400/d35400/FFFFFF?text=Canvas',
        imageGallery: [
            'https://placehold.co/600x400/d35400/FFFFFF?text=Canvas',
            'https://placehold.co/600x400/d35400/FFFFFF?text=Profile'
        ],
        category: 'casual',
        brand: 'puma',
        featured: false,
        tag: 'SALE',
        description: "The quintessential casual shoe. Our Classic Canvas sneaker is a wardrobe must-have. Simple, comfortable, and always in style, it's the perfect go-to for a laid-back look.",
        sizes: [
            { size: 7, stock: 10 },
            { size: 8, stock: 15 },
            { size: 9, stock: 0 },
            { size: 10, stock: 12 },
            { size: 11, stock: 8 },
            { size: 12, stock: 5 },
            { size: 13, stock: 0 }
        ]
    },
    {
        id: '15',
        name: 'Pro Bounce Madness',
        price: 140.00,
        image: 'https://placehold.co/600x400/8e44ad/FFFFFF?text=Bounce',
        imageGallery: [
            'https://placehold.co/600x400/8e44ad/FFFFFF?text=Bounce',
            'https://placehold.co/600x400/8e44ad/FFFFFF?text=Cushion'
        ],
        category: 'athletic',
        brand: 'adidas',
        featured: true,
        tag: 'NEW',
        description: "Responsive cushioning for all-game comfort. The Pro Bounce Madness basketball shoe features a flexible Bounce midsole that provides an energized feel on the court. A banked barrier adds lateral stability for quick side-to-side movements.",
        sizes: [
            { size: 10, stock: 10 },
            { size: 10.5, stock: 8 },
            { size: 11, stock: 5 },
            { size: 11.5, stock: 0 },
            { size: 12, stock: 12 },
            { size: 13, stock: 7 }
        ]
    },
    {
        id: '16',
        name: 'Derby Gents',
        price: 160.00,
        image: 'https://placehold.co/600x400/2c3e50/FFFFFF?text=Derby',
        imageGallery: [
            'https://placehold.co/600x400/2c3e50/FFFFFF?text=Derby',
            'https://placehold.co/600x400/2c3e50/FFFFFF?text=Stitching',
            'https://placehold.co/600x400/2c3e50/FFFFFF?text=Leather'
        ],
        category: 'formal',
        brand: 'nike', // Note: Brand might be odd, kept as original
        featured: false,
        tag: null,
        description: "Modern elegance meets classic design. The Derby Gents shoe is crafted from a single piece of premium leather for a sleek, seamless look. Perfect for formal occasions where you want to make a lasting impression.",
        sizes: [
            { size: 9, stock: 10 },
            { size: 9.5, stock: 8 },
            { size: 10, stock: 0 },
            { size: 10.5, stock: 12 },
            { size: 11, stock: 5 },
            { size: 11.5, stock: 3 },
            { size: 12, stock: 0 }
        ]
    },
];