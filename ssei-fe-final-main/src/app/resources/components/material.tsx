export default function Materials(){

  const studyMaterials = [
    {
      title: 'Comprehensive Exam Preparation Checklist',
      category: 'Downloads',
      time: '5 min read',
      excerpt: 'Stay organized and ready for your upcoming exams with our checklist.',
    },
    {
      title: 'Download Our Financial Formula Sheets',
      category: 'E-books',
      time: '5 min read',
      excerpt: 'Master key financial concepts with our easy-to-use formula sheets.',
    },
    {
      title: 'Explore Our Free PDFs',
      category: 'PDFs',
      time: '5 min read',
      excerpt: 'Access a variety of PDFs for your finance education.',
    },
  ];
    return  <section className="text-center mt-20">
    <p className="text-sm text-gray-500 font-medium">Resources</p>
    <h2 className="text-2xl md:text-3xl font-bold mt-1 mb-2">Essential Study Materials</h2>
    <p className="text-gray-600 mb-10">Access valuable resources for your finance studies.</p>

    <div className="grid md:grid-cols-3 gap-6 mb-6">
      {studyMaterials.map((resource, idx) => (
        <div key={idx} className="border rounded-md overflow-hidden shadow-sm">
          <div className="h-48 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">[ Image ]</span>
          </div>
          <div className="p-4 text-left space-y-2">
            <div className="text-xs text-gray-500 flex gap-4">
              <span className="px-2 py-0.5 bg-gray-100 rounded">{resource.category}</span>
              <span>{resource.time}</span>
            </div>
            <h3 className="font-semibold">{resource.title}</h3>
            <p className="text-sm text-gray-600">{resource.excerpt}</p>
            <button className="text-sm font-medium hover:underline">
              {resource.category === 'Downloads' ? 'Learn More' : 'Read more'} →
            </button>
          </div>
        </div>
      ))}
    </div>
    <button className="border border-black px-5 py-2 text-sm rounded">View all</button>
  </section>
}