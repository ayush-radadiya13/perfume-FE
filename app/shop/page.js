import Navbar from "@/shared/components/home/header";
import BestSellingProductsPage from "@/shared/components/shop/BestSellingProductsPage";
import SpecialOffers from "@/shared/components/shop/SpecialOffers";
import Footer from "@/shared/components/home/footer";

export default function ShopPage() {
    return (
        <>
            <Navbar />
            <BestSellingProductsPage />
            <SpecialOffers/>
            <Footer/>
        </>
    );
}
