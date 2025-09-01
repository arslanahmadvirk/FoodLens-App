// app/(onboard)/obstacles.tsx
import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

const opts = [
  "Lack of consistency",
  "Unhealthy eating habits",
  "Lack of support",
  "Busy schedule",
  "Lack of meal inspiration",
];

// Map each obstacle to an icon name
const iconMap: Record<
  string,
  React.ComponentProps<typeof FontAwesome5>["name"]
> = {
  "Lack of consistency": "sync-alt",
  "Unhealthy eating habits": "hamburger",
  "Lack of support": "hands-helping",
  "Busy schedule": "calendar-alt",
  "Lack of meal inspiration": "lightbulb",
};

export default function ObstaclesScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();

  function toggle(o: string) {
    const newArr = data.obstacles.includes(o)
      ? data.obstacles.filter((x) => x !== o)
      : [...data.obstacles, o];
    setField("obstacles", newArr);
  }

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        What is stopping you?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        We’ll help you overcome it.
      </Text>

      {opts.map((o) => {
        const selected = data.obstacles.includes(o);
        return (
          <TouchableOpacity
            key={o}
            onPress={() => toggle(o)}
            className={`flex-row items-center rounded-xl py-3 px-4 mb-4 ${
              selected ? "bg-blue-600" : "bg-white"
            }`}
          >
            <FontAwesome5
              name={iconMap[o]}
              size={20}
              color={selected ? "#fff" : "#000"}
              className="mr-3"
            />
            <Text
              className={`flex-1 text-center font-bold ${
                selected ? "text-white" : "text-black"
              }`}
            >
              {o}
            </Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        onPress={() => router.push("/(onboard)/diet")}
        className="bg-yellow-400 rounded-full py-4 items-center mt-auto mb-10"
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
