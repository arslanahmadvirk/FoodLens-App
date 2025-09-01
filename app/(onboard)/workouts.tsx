// app/(onboard)/workouts.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

const opts = ["0-2", "3-5", "6+"];

export default function WorkoutsScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        How many workouts per week?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        To set your activity level.
      </Text>
      {opts.map((o: any) => (
        <TouchableOpacity
          key={o}
          onPress={() => setField("workouts", o)}
          className={`bg-white rounded-xl py-3 px-4 mb-4 ${
            data.workouts === o ? "bg-blue-600" : ""
          }`}
        >
          <Text
            className={`text-center font-bold ${
              data.workouts === o ? "text-white" : "text-black"
            }`}
          >
            {o}{" "}
            {o === "0-2"
              ? "Workouts now and then"
              : o === "3-5"
              ? "A few/week"
              : "Dedicated athlete"}
          </Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        onPress={() => router.push("/(onboard)/heightWeight")}
        className="bg-yellow-400 rounded-full py-4 items-center mt-auto mb-10"
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
