// app/(onboard)/heightWeight.tsx

import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import React from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";
import "../../global.css";

export default function HeightWeightScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();
  const [useMetric, setUseMetric] = React.useState(true);

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        Height & Weight
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        This will calibrate your plan.
      </Text>

      {/* Units Toggle */}
      <View className="flex-row items-center justify-center mb-6">
        <Text className="text-gray-300 mr-2">Imperial</Text>
        <Switch
          value={useMetric}
          onValueChange={setUseMetric}
          trackColor={{ true: "#fde047", false: "#555" }}
        />
        <Text className="text-gray-300 ml-2">Metric</Text>
      </View>

      {/* Height Slider */}
      <Text className="text-gray-400 mb-1">
        Height:{" "}
        <Text className="text-white font-bold">
          {useMetric
            ? `${data.height} cm`
            : `${Math.round(data.height * 0.3937)} in`}
        </Text>
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={useMetric ? 140 : 55}
        maximumValue={useMetric ? 210 : 83}
        step={1}
        value={data.height}
        onValueChange={(v) => setField("height", Math.round(v))}
        minimumTrackTintColor="#fde047"
        maximumTrackTintColor="#555"
        thumbTintColor="#fde047"
      />

      {/* Weight Slider */}
      <Text className="text-gray-400 mb-1 mt-6">
        Weight:{" "}
        <Text className="text-white font-bold">
          {useMetric
            ? `${data.weight} kg`
            : `${Math.round(data.weight * 2.205)} lbs`}
        </Text>
      </Text>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={useMetric ? 40 : 88}
        maximumValue={useMetric ? 150 : 330}
        step={1}
        value={data.weight}
        onValueChange={(v) => setField("weight", Math.round(v))}
        minimumTrackTintColor="#fde047"
        maximumTrackTintColor="#555"
        thumbTintColor="#fde047"
      />

      {/* Next Button */}
      <View className="mt-8">
        <TouchableOpacity
          onPress={() => router.push("/(onboard)/birthdate")}
          className="bg-yellow-400 rounded-full py-4 items-center mt-auto mb-10"
        >
          <Text className="text-black font-bold text-lg">Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
