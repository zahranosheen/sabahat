import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center text-center p-6">
      {/* Hero Section */}
      <h1 className="text-5xl font-bold text-pink-800 mb-4">
        Elegant Ladies Bags
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Discover our exclusive collection of stylish, durable, and trendy ladies bags.  
        Perfect for casual outings, office, and special occasions.
      </p>

      {/* Product Image */}
      <Image
        src="/lady.jpeg"
        alt="Ladies Bag"
        width={500}
        height={400}
        className="rounded-lg shadow-lg mb-8"
      />

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mt-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-pink-700">Trendy Designs</h2>
          <p className="text-gray-600 mt-2">
            Stay fashionable with the latest bag designs loved by women worldwide.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-pink-700">Premium Quality</h2>
          <p className="text-gray-600 mt-2">
            Made with high-quality leather and fabric for long-lasting use.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-pink-700">Affordable Prices</h2>
          <p className="text-gray-600 mt-2">
            Elegant bags at prices that won’t break the bank.
          </p>
        </div>
      </div>
    </div>
  );
}
