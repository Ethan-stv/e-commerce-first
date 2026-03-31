import Footer from "@/components/footer";
import Arrivals from "@/components/home/arrivals";
import HappyCustomers from "@/components/home/happy-customers";
import Header from "@/components/home/header";
import Navbar from "@/components/layout/header/navbar";
import { ScrollView, StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Navbar />
      <Header />
      <View style={{ width: "100%", height: 96, backgroundColor: "black" }} />
      <Arrivals />
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
