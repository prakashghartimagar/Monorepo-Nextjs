import { Button } from '@monorepo/ui';
import { formatCurrency, formatDate } from '@monorepo/utils';
import { Product } from '@monorepo/types';

// Mock data to demonstrate the monorepo structure
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Widget',
    description: 'High-quality widget for all your needs',
    price: 99.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    inStock: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Super Gadget',
    description: 'The latest in gadget technology',
    price: 149.99,
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    inStock: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    name: 'Amazing Tool',
    description: 'Essential tool for professionals',
    price: 79.99,
    category: 'Tools',
    imageUrl: 'https://images.unsplash.com/photo-1581147036321-10a937cb106b?w=400',
    inStock: false,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Monorepo Web App
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          This is a demonstration of a Next.js monorepo architecture with shared packages.
          Explore the products below to see how shared components and utilities work together.
        </p>
        <div className="flex justify-center space-x-4">
          <Button variant="primary" size="lg">
            Explore Products
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Monorepo Benefits
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Shared Components
            </h3>
            <p className="text-gray-600">
              Reusable UI components like buttons, cards, and forms are shared across all applications.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Shared Utilities
            </h3>
            <p className="text-gray-600">
              Common functions like date formatting, currency formatting, and validation are centralized.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Type Safety
            </h3>
            <p className="text-gray-600">
              Shared TypeScript types ensure consistency across all applications in the monorepo.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Featured Products
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {mockProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">
                    {formatCurrency(product.price)}
                  </span>
                  <Button
                    variant={product.inStock ? 'primary' : 'secondary'}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Added {formatDate(product.createdAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-600 text-white py-12 rounded-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            Monorepo Statistics
          </h2>
          <div className="grid md:grid-cols-4 gap-8 mt-8">
            <div>
              <div className="text-3xl font-bold">3</div>
              <div className="text-primary-100">Applications</div>
            </div>
            <div>
              <div className="text-3xl font-bold">4</div>
              <div className="text-primary-100">Shared Packages</div>
            </div>
            <div>
              <div className="text-3xl font-bold">10+</div>
              <div className="text-primary-100">UI Components</div>
            </div>
            <div>
              <div className="text-3xl font-bold">20+</div>
              <div className="text-primary-100">Utility Functions</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 