export default function Contact() {
    return <footer className="bg-white py-12 border-t px-6 text-sm text-center md:text-left">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
            <div>
                <h4 className="font-semibold text-lg mb-2">📩 Contact</h4>
                <p className="text-gray-600">Join our vibrant community for collaborative learning and support.</p>
                <p className="mt-2 text-blue-600 underline">connect@sasei.edu</p>
            </div>
            <div>
                <h4 className="font-semibold text-lg mb-2">📞 Reach</h4>
                <p className="text-gray-600">We’re here to assist you with any inquiries.</p>
                <p className="mt-2 text-blue-600 underline">+1 (555) 123-4567</p>
            </div>
            <div>
                <h4 className="font-semibold text-lg mb-2">📍 Location</h4>
                <p className="text-gray-600">Visit us for in-person support and resources.</p>
                <p className="mt-2 text-blue-600 underline">456 Learning Ave, Melbourne VIC 3000 AU</p>
            </div>
        </div>
    </footer>
}