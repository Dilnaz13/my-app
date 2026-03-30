import { Stack } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function _Layout() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ paddingHorizontal: 15, paddingVertical: 10 }}>
        <Text style={{ fontSize: 16, color: "black" }}>(auth)</Text>
      </View>

      <View
        style={{
          backgroundColor: "#f0f0f0",
          paddingVertical: 35,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 18 }}>Layout Auth</Text>
      </View>

      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}
