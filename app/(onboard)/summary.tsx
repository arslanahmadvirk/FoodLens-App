// app/(onboard)/summary.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

import carbsIcon from "../../assets/images/carbs.png";
import fatsIcon from "../../assets/images/fats.png";
import proteinIcon from "../../assets/images/protein.png";

const screenWidth = Dimensions.get("window").width;

export default function SummaryScreen() {
  const { data } = useOnboarding();
  const router = useRouter();

  // age in years
  const age = data.birthDate
    ? Math.floor(
        (Date.now() - data.birthDate.getTime()) / (365.25 * 24 * 3600 * 1000)
      )
    : 30;
  const height = data.height;
  const weight = data.weight;
  const s = data.gender === "male" ? 5 : -161;
  // Mifflin St Jeor
  const bmr = 10 * weight + 6.25 * height - 5 * age + s;
  // activity factor
  const activityFactor =
    data.workouts === "0-2" ? 1.2 : data.workouts === "3-5" ? 1.375 : 1.55;
  // TDEE
  const calories = Math.round(bmr * activityFactor);
  // adjust for pace +/- (500 kcal ~0.5kg/wk)
  const calAdj = data.pace === 0.1 ? -100 : data.pace === 0.8 ? 0 : 500;
  const dailyCalories = calories + calAdj;

  // macros 20/50/30
  const proteinG = Math.round((dailyCalories * 0.2) / 4);
  const carbsG = Math.round((dailyCalories * 0.5) / 4);
  const fatsG = Math.round((dailyCalories * 0.3) / 9);

  return (
    <View className="flex-1 bg-black items-center px-4 pt-12">
      <Text className="text-white text-2xl font-bold mb-6 text-center">
        Congratulations, your plan is ready!
      </Text>

      <View
        className="bg-gray-900 rounded-2xl p-6 mb-6 shadow-lg"
        style={{ width: screenWidth - 32 }}
      >
        <Text className="text-gray-400 text-sm">Calories / day</Text>
        <Text className="text-yellow-400 text-4xl font-bold mb-4">
          {dailyCalories}
        </Text>
        <View className="flex-row justify-between">
          <View className="items-center">
            <Text className="text-gray-400 text-sm">Protein</Text>
            <View className="flex-row items-center">
              <Image source={proteinIcon} style={{ width: 16, height: 16 }} />
              <Text className="text-gray-200 ml-1">{proteinG}g</Text>
            </View>
            {/* <Text className="text-white font-bold">{proteinG}g</Text> */}
          </View>
          <View className="items-center">
            <Text className="text-gray-400 text-sm">Carbs</Text>
            <View className="flex-row items-center">
              <Image source={carbsIcon} style={{ width: 16, height: 16 }} />
              <Text className="text-gray-200 ml-1">{carbsG}g</Text>
            </View>
          </View>
          <View className="items-center">
            <Text className="text-gray-400 text-sm">Fats</Text>
            <View className="flex-row items-center">
              <Image source={fatsIcon} style={{ width: 16, height: 16 }} />
              <Text className="text-gray-200 ml-1">{fatsG}g</Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => router.replace("/HomeScreens/SummaryScreen")}
        className="bg-yellow-400 rounded-full py-4 px-12 shadow-md"
      >
        <Text className="text-black font-bold text-lg">Let’s Go!</Text>
      </TouchableOpacity>
    </View>
  );
}
