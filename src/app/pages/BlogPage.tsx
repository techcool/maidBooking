import { Footer } from '../components/Footer';

export function BlogPage() {
  const articles = [
    {
      title: 'Spring Cleaning Tips: Refresh Your Home',
      date: 'May 15, 2024',
      excerpt: 'Learn the best practices for deep cleaning your home this spring.'
    },
    {
      title: 'The Importance of Regular Home Maintenance',
      date: 'May 10, 2024',
      excerpt: 'Why consistent cleaning and maintenance extends your home\'s lifespan.'
    },
    {
      title: 'Eco-Friendly Cleaning Solutions',
      date: 'May 5, 2024',
      excerpt: 'Discover sustainable alternatives for household cleaning products.'
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow pt-32">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
          <h1 className="text-5xl font-black text-black mb-4">
            Our <span className="text-[#F78303]">Blog</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Tips, insights, and stories about home cleaning and care.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {articles.map((article) => (
              <article key={article.title} className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <p className="text-sm text-[#F78303] font-semibold mb-2">{article.date}</p>
                <h3 className="text-xl font-bold text-black mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <button className="text-[#F78303] font-semibold hover:text-[#e07200]">Read More →</button>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
