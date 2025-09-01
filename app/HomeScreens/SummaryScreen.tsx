import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Dimensions, Image, ScrollView, Text, View } from "react-native";
import { ProgressChart } from "react-native-chart-kit";

import carbsIcon from "../../assets/images/carbs.png";
import fatsIcon from "../../assets/images/fats.png";
import proteinIcon from "../../assets/images/protein.png";

const screenWidth = Dimensions.get("window").width;

// Sample data
const consumed = 1200;
const remain = 726;
const burned = 0;
const total = consumed + remain + burned;

// Day selector data
const days = ["T", "F", "S", "S", "M", "T", "W"];
const dates = [20, 21, 22, 23, 24, 25, 26];
const todayIndex = 5; // highlight “T” at position 5

const meals = [
  {
    id: 1,
    name: "Brownie with Ice Cream",
    calories: 550,
    time: "19:11",
    macros: { protein: 8, carbs: 75, fats: 25 },
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
  },
  {
    id: 2,
    name: "Teriyaki Tofu Rice Bowl",
    calories: 650,
    time: "19:10",
    macros: { protein: 35, carbs: 75, fats: 20 },
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
  },
  {
    id: 3,
    name: "Teriyaki Tofu Rice Bowl",
    calories: 650,
    time: "19:10",
    macros: { protein: 35, carbs: 75, fats: 20 },
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
  },
];

// Chart config (gold gradient)
const chartConfig = {
  backgroundGradientFrom: "#252525",
  backgroundGradientTo: "#252525",
  color: (opacity: number = 1) => `rgba(251,191,36,${opacity})`,
};

export default function SummaryScreen() {
  return (
    <View className="flex-1 bg-black">
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 pt-10 pb-2">
        <Text className="text-white text-2xl font-bold">FoodLens</Text>
        <View className="flex-row items-center bg-gray-800 px-3 py-1 rounded-full">
          <Ionicons name="flame" size={18} color="#fde047" />
          <Text className="text-white ml-1 font-bold">1</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Day Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 mb-4"
        >
          {days.map((d, i) => (
            <View key={i} className="mr-4 items-center">
              <View
                className={`w-10 h-10 rounded-full justify-center items-center ${
                  i === todayIndex
                    ? "border-2 border-yellow-400"
                    : "border border-gray-600"
                }`}
              >
                <Text
                  className={`${
                    i === todayIndex ? "text-white font-bold" : "text-gray-400"
                  }`}
                >
                  {d}
                </Text>
              </View>
              <Text
                className={`mt-1 ${
                  i === todayIndex ? "text-white font-bold" : "text-gray-400"
                }`}
              >
                {dates[i]}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Summary Card */}
        <View
          className="bg-[#252525] rounded-2xl mx-4 p-4"
          style={{ width: screenWidth - 32 }}
        >
          {/* Top row: consumed, donut, burned */}
          <View className="flex-row justify-between items-center">
            {/* Consumed */}
            <View className="items-center w-20">
              <Text className="text-white text-2xl font-bold">
                {consumed.toLocaleString()}{" "}
                <Text className="text-sm font-normal">kcal</Text>
              </Text>
              <Text className="text-gray-400">Consumed</Text>
            </View>

            {/* Donut */}
            <View className="items-center">
              <ProgressChart
                data={{ data: [remain / total] }}
                width={160}
                height={160}
                strokeWidth={16}
                radius={64}
                chartConfig={chartConfig}
                hideLegend
              />
              <View
                className="absolute justify-center items-center"
                style={{ top: 56 }}
              >
                <Text className="text-white text-xl font-bold">{remain}</Text>
                <Text className="text-gray-400 text-xs">Remain</Text>
              </View>
            </View>

            {/* Burned */}
            <View className="items-center w-20">
              <Text className="text-white text-2xl font-bold">
                {burned} <Text className="text-sm font-normal">kcal</Text>
              </Text>
              <Text className="text-gray-400">Burned</Text>
            </View>
          </View>

          {/* Macro bars */}
          <View className="mt-4 space-y-2">
            {[
              {
                label: "CARBS",
                value: `${meals[1].macros.carbs}g / 232g`,
                pct: (75 / 232) * 100,
                color: "bg-green-400",
              },
              {
                label: "PROTEIN",
                value: `${meals[1].macros.protein}g / 130g`,
                pct: (43 / 130) * 100,
                color: "bg-blue-400",
              },
              {
                label: "FATS",
                value: `${meals[1].macros.fats}g / 54g`,
                pct: (20 / 54) * 100,
                color: "bg-yellow-400",
              },
            ].map((m) => (
              <View key={m.label}>
                <Text className="text-gray-400 text-xs font-bold mb-1">
                  {m.label}
                </Text>
                <View className="bg-gray-800 h-2 rounded-full overflow-hidden mb-1">
                  <View
                    className={`${m.color} h-full`}
                    style={{ width: `${m.pct}%` }}
                  />
                </View>
                <Text className="text-gray-400 text-xs">{m.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Meal Cards */}
        <View className="mt-6 space-y-4 px-4">
          {meals.map((meal) => (
            <View
              key={meal.id}
              className="bg-[#252525] rounded-2xl flex-row items-center p-4"
            >
              <Image
                source={{ uri: meal.image }}
                className="w-16 h-16 rounded-lg mr-4"
              />
              <View className="flex-1">
                {/* Title + time */}
                <View className="flex-row justify-between">
                  <Text className="text-white font-semibold">{meal.name}</Text>
                  <Text className="text-gray-400">{meal.time}</Text>
                </View>

                {/* Calories */}
                <View className="flex-row items-center mt-1">
                  <Ionicons name="flame" size={16} color="#fde047" />
                  <Text className="text-white font-bold ml-1">
                    {meal.calories}
                  </Text>
                  <Text className="text-white ml-1">calories</Text>
                </View>

                {/* Macros with custom icons */}
                <View className="flex-row mt-2 space-x-6">
                  {/* Protein */}
                  <View className="flex-row items-center">
                    <Image
                      source={proteinIcon}
                      style={{ width: 16, height: 16 }}
                    />
                    <Text className="text-gray-200 ml-1">
                      {meal.macros.protein}g
                    </Text>
                  </View>
                  {/* Carbs */}
                  <View className="flex-row items-center">
                    <Image
                      source={carbsIcon}
                      style={{ width: 16, height: 16 }}
                    />
                    <Text className="text-gray-200 ml-1">
                      {meal.macros.carbs}g
                    </Text>
                  </View>
                  {/* Fats */}
                  <View className="flex-row items-center">
                    <Image
                      source={fatsIcon}
                      style={{ width: 16, height: 16 }}
                    />
                    <Text className="text-gray-200 ml-1">
                      {meal.macros.fats}g
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
