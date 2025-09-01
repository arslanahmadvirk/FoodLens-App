// app/(onboard)/gender.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

export default function GenderScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        Choose your Gender
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        This will calibrate your plan.
      </Text>
      {(["male", "female"] as const).map((g) => (
        <TouchableOpacity
          key={g}
          onPress={() => setField("gender", g)}
          className={`bg-white rounded-xl py-3 px-4 mb-4 ${
            data.gender === g ? "bg-blue-600" : ""
          }`}
        >
          <Text
            className={`text-center font-bold ${
              data.gender === g ? "text-white" : "text-black"
            }`}
          >
            {g === "male" ? "🧔 Male" : "👩 Female"}
          </Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        onPress={() => router.push("/(onboard)/workouts")}
        className="bg-yellow-400 rounded-full py-4 items-center mt-auto mb-10"
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
