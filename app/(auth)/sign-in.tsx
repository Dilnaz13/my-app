import { router } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

const SignIn = () => {
  return (
    <View style={{ flex: 1, paddingTop: 60, alignItems: "center" }}>
      <Text>Sign In</Text>
      <Button title="Sign Up" onPress={() => router.push("/sign-up")} />
    </View>
  );
};

export default SignIn;
