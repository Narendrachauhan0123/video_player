const blogPosts = [
    {
      title: 'Mastering Financial Markets: A Guide',
      category: 'Finance',
      time: '5 min read',
      excerpt: 'Learn key strategies to navigate the financial markets effectively.',
    },
    {
      title: 'Career Tips for Aspiring Accountants',
      category: 'Advice',
      time: '5 min read',
      excerpt: 'Essential tips to boost your accounting career prospects.',
    },
  ];
export default function  Blog(){
    return  <section className="text-center mb-16">
    <p className="text-sm text-gray-500 font-medium">Blog</p>
    <h1 className="text-3xl md:text-4xl font-bold mt-1 mb-2">Your Path to Success</h1>
    <p className="text-gray-600 mb-10">Explore insights and strategies for your finance career.</p>

    <div className="grid md:grid-cols-2 gap-6 mb-6">
      {blogPosts.map((post, idx) => (
        <div key={idx} className="border rounded-md overflow-hidden shadow-sm">
          <div className="h-48 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">[ Image ]</span>
          </div>
          <div className="p-4 text-left space-y-2">
            <div className="text-xs text-gray-500 flex gap-4">
              <span className="px-2 py-0.5 bg-gray-100 rounded">{post.category}</span>
              <span>{post.time}</span>
            </div>
            <h3 className="font-semibold">{post.title}</h3>
            <p className="text-sm text-gray-600">{post.excerpt}</p>
            <button className="text-sm font-medium hover:underline">Read more →</button>
          </div>
        </div>
      ))}
    </div>
    <button className="border border-black px-5 py-2 text-sm rounded">View all</button>
  </section>
}