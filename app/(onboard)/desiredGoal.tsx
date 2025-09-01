// app/(onboard)/goal.tsx
import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

export default function GoalScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();
  // initialize from context or default to “Maintain”
  const [goal, setGoal] = useState<"lose" | "maintain" | "gain">(
    data.goal || "maintain"
  );

  const options: {
    key: "lose" | "maintain" | "gain";
    label: string;
    icon: React.ComponentProps<typeof FontAwesome5>["name"];
  }[] = [
    { key: "lose", label: "Lose Weight", icon: "arrow-circle-down" },
    { key: "maintain", label: "Maintain", icon: "balance-scale" },
    { key: "gain", label: "Gain Weight", icon: "chart-line" },
  ];

  const proceed = () => {
    setField("goal", goal);
    router.push("/(onboard)/desiredWeight");
  };

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      {/* Title + subtitle */}
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        What is your goal?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        This helps us generate a plan for your calorie intake.
      </Text>

      {/* Option cards */}
      <View className="space-y-4 mb-8">
        {options.map((opt) => {
          const selected = opt.key === goal;
          return (
            <TouchableOpacity
              key={opt.key}
              onPress={() => setGoal(opt.key)}
              className={`flex-row items-center p-4 rounded-xl ${
                selected ? "bg-yellow-400" : "bg-white"
              }`}
            >
              <FontAwesome5
                name={opt.icon}
                size={20}
                color={selected ? "#000" : "#333"}
                className="mr-4"
              />
              <Text
                className={`text-lg ml-1.5 font-semibold ${
                  selected ? "text-black" : "text-gray-800"
                }`}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Next button */}
      <TouchableOpacity
        onPress={proceed}
        disabled={!goal}
        className={`bg-yellow-400 rounded-full py-4 items-center ${
          !goal ? "opacity-50" : ""
        }`}
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
