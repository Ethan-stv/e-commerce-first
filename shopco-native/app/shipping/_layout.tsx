import { Stack } from "expo-router";

export default function ShippingLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Shipping",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
