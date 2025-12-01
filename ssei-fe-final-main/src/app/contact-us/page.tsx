import { getMarque } from "api/home";
import ContactForm from "./components/contact-form";
import ContactInfo from "./components/contact-info";
import Header from "./components/header";
import Footer from "@components/footer";
import HeaderWithMarquee from "@components/nav-marque";

export default async function ContactPage() {
    const marque = await getMarque()
    return (
        <main className="bg-white text-black ">
            <HeaderWithMarquee marque={marque} />
            <div className="px-6 py-16 max-w-4xl mx-auto">
                <Header />
                <ContactForm />
            </div>
            <ContactInfo />
            <Footer />
        </main>
    );
}
