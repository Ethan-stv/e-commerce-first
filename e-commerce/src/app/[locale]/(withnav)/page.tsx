import Footer from "@/components/footer";
import Arrivals from "@/components/home/arrivals";
import HappyCustomers from "@/components/home/happy-customers";
import Header from "@/components/home/header";
import Navbar from "@/components/layout/header/navbar";

export default function Home() {
  return (
    <div className="bg-gray-100">
      <Navbar />
      <Header />
      <div className="w-full h-24 bg-black" />
      <Arrivals />
      <Footer />
    </div>
  );
}
