// app/(onboard)/desiredWeight.tsx
import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";
import "../../global.css";

export default function DesiredWeightScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();
  const [target, setTarget] = useState<number>(data.desiredWeight);

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        What’s your target weight?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        Helps tailor your calorie goal.
      </Text>

      <Text className="text-gray-400 mb-1">
        Target Weight: <Text className="text-white font-bold">{target} kg</Text>
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={30}
        maximumValue={150}
        step={1}
        value={target}
        onValueChange={(v) => setTarget(Math.round(v))}
        minimumTrackTintColor="#fde047"
        maximumTrackTintColor="#555"
        thumbTintColor="#fde047"
      />

      <View className="mt-8">
        <TouchableOpacity
          onPress={() => {
            setField("desiredWeight", target);
            router.push("/(onboard)/pace");
          }}
          className="bg-yellow-400 rounded-full py-4 items-center mb-10"
        >
          <Text className="text-black font-bold text-lg">Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
