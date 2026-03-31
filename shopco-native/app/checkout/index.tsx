import Info from "@/components/checkout/info";
import { StyleSheet, View } from "react-native";

export default function Checkout() {
  return (
    <View style={styles.container}>
      <Info />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
