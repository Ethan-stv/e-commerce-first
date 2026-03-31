import Footer from "@/components/footer";
import Navbar from "@/components/layout/header/navbar";
import Main from "@/components/shop/main";
import { ScrollView, StyleSheet } from "react-native";

export default function Shop() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Main />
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
