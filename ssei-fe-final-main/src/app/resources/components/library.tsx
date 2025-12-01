export default function Library(){
    return  <section className="bg-gray-50 py-16 px-6 text-center">
    <h2 className="text-2xl font-bold mb-2">Video Library</h2>
    <p className="text-gray-600 mb-8">Explore our collection of insightful educational videos.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
      <div className="bg-gray-300 aspect-video flex items-center justify-center">[ Video 1 ]</div>
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-gray-300 h-40 flex items-center justify-center">[ Video 2 ]</div>
        <div className="bg-gray-300 h-40 flex items-center justify-center">[ Video 3 ]</div>
      </div>
    </div>
  </section>
}