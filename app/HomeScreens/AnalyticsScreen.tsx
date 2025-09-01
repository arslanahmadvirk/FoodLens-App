// screens/Analytics/AnalyticsScreen.tsx

import { FontAwesome5 } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { BarChart, LineChart } from "react-native-chart-kit";
import "../../global.css";

const screenWidth = Dimensions.get("window").width;

const weeklyDataSets = {
  Daily: {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [{ data: [1800, 2100, 1900, 2050, 1700, 1600, 2000] }],
  },
  Weekly: {
    labels: ["W1", "W2", "W3", "W4"],
    datasets: [{ data: [13000, 14000, 13500, 14200] }],
  },
  Monthly: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{ data: [60000, 62000, 61000, 63000, 64000, 65000] }],
  },
};

const macroDataSets = {
  Daily: {
    labels: ["Protein", "Carbs", "Fats"],
    datasets: [{ data: [230, 900, 290] }],
  },
  Weekly: {
    labels: ["Protein", "Carbs", "Fats"],
    datasets: [{ data: [1500, 6300, 2030] }],
  },
  Monthly: {
    labels: ["Protein", "Carbs", "Fats"],
    datasets: [{ data: [6000, 25200, 8120] }],
  },
};

const chartConfig = {
  backgroundGradientFrom: "#18181b",
  backgroundGradientTo: "#18181b",
  color: (opacity = 1) => `rgba(255,205,50,${opacity})`,
  propsForDots: { r: "4", strokeWidth: "2", stroke: "#ffe066" },
};

const macroChartConfig = {
  backgroundGradientFrom: "#18181b",
  backgroundGradientTo: "#18181b",
  color: (opacity = 1) => `rgba(239,68,68,${opacity})`,
};

const periods = ["Daily", "Weekly", "Monthly"] as const;

// — Dummy user metrics; replace these with your actual context or state —
const goalWeight = 63; // kg
const currentWeight = 60; // kg
const userHeightCm = 170; // cm

function SummaryStats({ data }: { data: number[] }) {
  const sum = data.reduce((a, b) => a + b, 0);
  const avg = Math.round(sum / data.length);
  const max = Math.max(...data);
  const min = Math.min(...data);

  return (
    <View className="flex-row justify-around mb-4">
      <View className="items-center">
        <Text className="text-yellow-400 font-bold">{avg}</Text>
        <Text className="text-gray-400 text-xs">Avg</Text>
      </View>
      <View className="items-center">
        <Text className="text-red-400 font-bold">{max}</Text>
        <Text className="text-gray-400 text-xs">Max</Text>
      </View>
      <View className="items-center">
        <Text className="text-blue-400 font-bold">{min}</Text>
        <Text className="text-gray-400 text-xs">Min</Text>
      </View>
    </View>
  );
}

function ChartCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ComponentProps<typeof FontAwesome5>["name"];
  children: React.ReactNode;
}) {
  return (
    <View className="bg-[#252525] rounded-2xl p-4 mb-6 shadow-lg">
      <View className="flex-row items-center mb-2">
        <FontAwesome5 name={icon} size={16} color="#ffe066" className="mr-2" />
        <Text className="text-white text-lg font-semibold ml-1">{title}</Text>
      </View>
      {children}
    </View>
  );
}

export default function AnalyticsScreen() {
  const [period, setPeriod] = useState<(typeof periods)[number]>("Weekly");
  const weeklyData = weeklyDataSets[period];
  const macroData = macroDataSets[period];

  // Compute BMI
  const bmi = useMemo(() => {
    const h = userHeightCm / 100;
    return +(currentWeight / (h * h)).toFixed(1);
  }, []);

  const bmiCategory = useMemo(() => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Healthy";
    if (bmi < 30) return "Overweight";
    return "Obese";
  }, [bmi]);

  const bmiPositionPercent = ((bmi - 10) / 30) * 100; // map 10–40 → 0–100%

  return (
    <View className="flex-1 bg-black">
      <View className="p-4 pt-10 pb-10">
        {/* ─── Top Section: Goal & Weights ─── */}
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <FontAwesome5 name="trophy" size={20} color="#fde047" />
            <Text className="text-yellow-400 font-bold ml-2">
              Goal Weight {goalWeight} kg
            </Text>
          </View>
          <TouchableOpacity className="bg-gray-800 px-4 py-2 rounded-full">
            <Text className="text-white font-medium">Update</Text>
          </TouchableOpacity>
        </View>

        <ScrollView>
          <View className="bg-gray-900 rounded-2xl p-4 mb-6">
            <View className="flex-row items-center mb-2">
              <FontAwesome5 name="dumbbell" size={18} color="#fff" />
              <Text className="text-white font-bold ml-2">
                Current Weight {currentWeight} kg
              </Text>
            </View>
            <Text className="text-gray-400 text-sm mb-4">
              Remember to update this at least once a week so we can adjust your
              plan to hit your goal.
            </Text>
            <TouchableOpacity className="bg-yellow-400 py-3 rounded-lg items-center">
              <Text className="text-black font-bold">Update your weight</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-gray-900 rounded-2xl p-4 mb-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white font-bold">Your BMI</Text>
              <FontAwesome5 name="info-circle" size={20} color="#888" />
            </View>
            <Text className="text-white text-3xl font-bold">{bmi}</Text>
            <Text
              className={`font-semibold mb-4 ${
                bmiCategory === "Healthy"
                  ? "text-green-600"
                  : bmiCategory === "Underweight"
                  ? "text-blue-400"
                  : bmiCategory === "Overweight"
                  ? "text-yellow-500"
                  : "text-red-500"
              }`}
            >
              {bmiCategory}
            </Text>
            <View className="h-3 rounded-full bg-gray-300 overflow-hidden">
              <View
                className={`h-full ${
                  bmiCategory === "Underweight"
                    ? "bg-blue-400"
                    : bmiCategory === "Healthy"
                    ? "bg-green-500"
                    : bmiCategory === "Overweight"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${bmiPositionPercent}%` }}
              />
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-blue-400 text-xs">Underweight</Text>
              <Text className="text-green-500 text-xs">Healthy</Text>
              <Text className="text-yellow-500 text-xs">Overweight</Text>
              <Text className="text-red-500 text-xs">Obese</Text>
            </View>
          </View>

          {/* ─── Analytics Header ─── */}
          <Text className="text-white text-2xl font-bold mb-4 pt-2">
            Analytics
          </Text>

          {/* ─── Period Toggle ─── */}
          <View className="flex-row justify-center mb-4">
            {periods.map((p) => (
              <TouchableOpacity
                key={p}
                onPress={() => setPeriod(p)}
                className={`px-4 py-2 mx-1 rounded-full ${
                  p === period ? "bg-yellow-400" : "bg-gray-800"
                }`}
              >
                <Text className={p === period ? "text-black" : "text-gray-400"}>
                  {p}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* ─── Summary Stats ─── */}
          <SummaryStats data={weeklyData.datasets[0].data} />

          {/* ─── Line Chart ─── */}
          <ChartCard title={`${period} Calories`} icon="chart-line">
            <LineChart
              key={`line-${period}`}
              data={weeklyData}
              width={screenWidth - 48}
              height={180}
              chartConfig={chartConfig}
              bezier
              withInnerLines={false}
              withDots
              style={{ borderRadius: 12 }}
              onDataPointClick={({ value, index }) =>
                Alert.alert(`Value: ${value}`, weeklyData.labels[index])
              }
            />
          </ChartCard>

          {/* ─── Bar Chart ─── */}
          <ChartCard title={`${period} Macros`} icon="apple-alt">
            <BarChart
              key={`bar-${period}`}
              data={macroData}
              width={screenWidth - 48}
              height={180}
              chartConfig={macroChartConfig}
              fromZero
              showBarTops
              style={{ borderRadius: 12 }}
              withHorizontalLabels
            />
          </ChartCard>
        </ScrollView>
      </View>
    </View>
  );
}
