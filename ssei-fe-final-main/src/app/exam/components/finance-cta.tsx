export default function FinanceCTA() {
    return (
      <section className="bg-primary text-white text-center py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            Ready to take the first step <br />
            towards a powerful finance career?
          </h2>
          <p className="text-white text-sm md:text-base mb-8">
            Join SSEI today and experience the difference.
          </p>
  
          <div className="md:flex justify-center gap-4 flex-wrap">
            <div>

           
            {/* <button  bg='white'  hoverColor='#09256b' className="px-6 py-3 rounded-full  border-2 border-white text-white text-base font-semibold hover:bg-white hover:text-blue-600 transition">
              Enroll Now
            </button> */}
             <button  className="px-6 py-3 rounded-full  border-2 border-white text-white text-base font-semibold hover:bg-white hover:text-blue-600 transition">
              Enroll Now
            </button>
             </div>
             <div>
            
            <button className="px-6 py-3 rounded-full border-2 border-white text-blue-600 bg-white font-semibold hover:bg-blue-500 hover:text-white transition">
              Contact Us
            </button>  
             </div>
          </div>
        </div>
      </section>
    );
  }
  