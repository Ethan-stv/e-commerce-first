import FooterWithNewsletter from "@/components/footer"
import Navbar from "@/components/layout/header/navbar"
import ProductScreen from "@/components/products"

export default function Products() {
    return (
        <div>
            <Navbar/>
            <ProductScreen/>
            <FooterWithNewsletter/>
        </div>
    )
}