// app/(onboard)/pace.tsx

import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

export default function PaceScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();
  const [value, setValue] = React.useState<number>(data.pace);

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        How fast do you want to reach your goal?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">Speed per week</Text>

      {/* Labels under slider */}
      <View className="flex-row justify-around mb-4">
        <Text className="text-gray-300">0.1 kg</Text>
        <Text className="text-gray-300">0.8 kg</Text>
        <Text className="text-gray-300">1.5 kg</Text>
      </View>

      {/* actual slider */}
      <Slider
        minimumValue={0.1}
        maximumValue={1.5}
        step={0.7}
        value={value}
        onValueChange={(v) => setValue(v)}
        minimumTrackTintColor="#fde047"
        maximumTrackTintColor="#555"
        thumbTintColor="#fde047"
        style={{ width: "100%", height: 40 }}
      />

      <Text className="text-yellow-300 text-center font-bold text-lg my-4">
        {value.toFixed(1)} kg/week
      </Text>

      <TouchableOpacity
        onPress={() => {
          setField("pace", value as any);
          router.push("/(onboard)/obstacles");
        }}
        className="bg-yellow-400 rounded-full py-4 items-center mt-auto mb-10"
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
