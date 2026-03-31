import FooterWithNewsletter from "@/components/footer";
import Navbar from "@/components/layout/header/navbar";
import OrdersScreen from "@/components/orders";

export default function Orders() {
  return (
    <div>
      <Navbar />
      <OrdersScreen />
      <FooterWithNewsletter />
    </div>
  );
}
