// app/(onboard)/loading.tsx
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function LoadingScreen() {
  const router = useRouter();
  const steps = [
    "Analyzing your answers",
    "Calculating your calorie goal",
    "Estimating your progress",
    "Finalizing your plan",
  ];
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      if (step < steps.length - 1) {
        setStep((s) => s + 1);
      } else {
        clearInterval(id);
        router.replace("/(onboard)/summary");
      }
    }, 800);
    return () => clearInterval(id);
  }, [step]);

  return (
    <View className="flex-1 bg-[#111] items-center justify-center px-6">
      <View className="mb-8">
        <Text className="text-white text-3xl font-bold">
          {Math.round(((step + 1) / steps.length) * 100)}%
        </Text>
      </View>
      <Text className="text-white text-lg mb-6">
        We’re setting everything up
      </Text>
      {steps.map((s, i) => (
        <Text
          key={s}
          className={`text-${i <= step ? "white" : "gray-500"} mb-1`}
        >
          {i <= step ? "✅" : "⚪️"} {s}
        </Text>
      ))}
    </View>
  );
}
