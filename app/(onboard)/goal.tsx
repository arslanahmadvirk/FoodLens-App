// app/(onboard)/goal.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

const options = [
  { key: "eat_healthier", label: "🥗 Eat and live healthier" },
  { key: "boost_energy", label: "⚡ Boost my energy and mood" },
  { key: "stay_consistent", label: "🔥 Stay motivated and consistent" },
  { key: "feel_better", label: "🤗 Feel better about my body" },
];

export default function GoalScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        What would you like to accomplish?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        This helps us personalize your plan.
      </Text>
      {options.map((o) => (
        <TouchableOpacity
          key={o.key}
          onPress={() => setField("goal", o.key as any)}
          className={`bg-white rounded-xl py-3 px-4 mb-4 ${
            data.goal === o.key ? "bg-blue-600" : ""
          }`}
        >
          <Text
            className={`text-center font-bold ${
              data.goal === o.key ? "text-white" : "text-black"
            }`}
          >
            {o.label}
          </Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        onPress={() => router.push("/(onboard)/loading")}
        className="bg-yellow-400 rounded-full py-4 items-center mt-auto mb-10"
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
