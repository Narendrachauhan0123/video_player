import HeaderWithMarquee from "@components/nav-marque";
import PurchaseOrder from "../component/PurchaseOrder";
import Footer from "@components/footer";
import { getMarque } from "api/home";

export default async function Checkout() {
    const marque = await getMarque()
    return (
        <>
            <HeaderWithMarquee marque={marque} />
            <PurchaseOrder />
            <Footer />
        </>
    );
}