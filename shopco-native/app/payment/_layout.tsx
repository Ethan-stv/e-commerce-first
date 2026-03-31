import { Stack } from "expo-router";

export default function PaymentLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Payment",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
