import PaymentPage from "@/components/checkout/payment";
import { StyleSheet, View } from "react-native";

export default function Payment() {
  return (
    <View style={styles.container}>
      <PaymentPage/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
