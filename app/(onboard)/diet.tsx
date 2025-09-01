// app/(onboard)/diet.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

const options = [
  { key: "classic", label: "🍽️ Classic" },
  { key: "pescatarian", label: "🐟 Pescatarian" },
  { key: "vegetarian", label: "🥕 Vegetarian" },
  { key: "vegan", label: "🌱 Vegan" },
];

export default function DietScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        Do you follow a specific diet?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        This will help us adjust your plan.
      </Text>
      {options.map((o) => (
        <TouchableOpacity
          key={o.key}
          onPress={() => setField("diet", o.key as any)}
          className={`bg-white rounded-xl py-3 px-4 mb-4 ${
            data.diet === o.key ? "bg-blue-600" : ""
          }`}
        >
          <Text
            className={`text-center font-bold ${
              data.diet === o.key ? "text-white" : "text-black"
            }`}
          >
            {o.label}
          </Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        onPress={() => router.push("/(onboard)/goal")}
        className="bg-yellow-400 rounded-full py-4 items-center mt-auto mb-10"
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
