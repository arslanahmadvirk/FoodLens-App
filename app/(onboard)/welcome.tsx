// app/(onboard)/welcome.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {
  const router = useRouter();
  return (
    <View className="flex-1 bg-black items-center justify-center px-6">
      <Image
        source={{ uri: "https://img.icons8.com/emoji/96/salad-emoji.png" }}
        className="w-24 h-24 mb-8"
      />
      <Text className="text-3xl text-yellow-400 font-bold mb-4 text-center">
        Welcome to FoodLens
      </Text>
      <Text className="text-lg text-gray-100 text-center mb-8">
        Discover calories instantly. Snap a pic, get nutrition breakdown.
      </Text>
      <TouchableOpacity
        onPress={() => router.push("/(onboard)/gender")}
        className="bg-yellow-400 rounded-full px-10 py-4"
      >
        <Text className="text-lg font-bold text-black">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
