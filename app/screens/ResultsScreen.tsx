import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PieChart } from "react-native-gifted-charts";
import "../../global.css";

const screenWidth = Dimensions.get("window").width;

// Dummy data
const macros = { protein: 28, carbs: 70, fats: 22, calories: 620 };
const vitamins = [
  { name: "Vitamin A", val: 950, unit: "µg", pct: 105, icon: "eye" },
  { name: "Vitamin C", val: 18, unit: "mg", pct: 20, icon: "lemon" },
  { name: "Vitamin D", val: 4, unit: "µg", pct: 20, icon: "sun" },
];
const minerals = [
  { name: "Calcium", val: 120, unit: "mg", pct: 12, icon: "bone" },
  { name: "Iron", val: 4, unit: "mg", pct: 22, icon: "dumbbell" },
];
const ingredients = [
  { name: "Grilled beef", kcal: 200, pct: 32 },
  { name: "White rice", kcal: 120, pct: 19 },
  { name: "Yellow rice", kcal: 180, pct: 29 },
  { name: "Roasted carrots", kcal: 80, pct: 12 },
  { name: "Greens", kcal: 40, pct: 6 },
];

// Custom donut chart to match reference image (blue/yellow/red arcs)
type MacroDonutProps = {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
};

export function MacroDonut({
  protein,
  carbs,
  fats,
  calories,
}: MacroDonutProps) {
  const size = 130;
  const stroke = 13;
  const radius = size / 2; // outer radius = 50
  const innerRadius = radius - stroke; // inner hole radius = 34

  const data = [
    { value: carbs, color: "#FACC15" }, // Carbs
    { value: fats, color: "#0EA5E9" }, // Fats
    { value: protein, color: "#F43F5E" }, // Protein
  ];

  return (
    <View style={{ width: size, height: size }} className="mt-7">
      <PieChart
        data={data}
        donut
        backgroundColor="#232425"
        radius={radius}
        innerRadius={innerRadius}
        showGradient={false}
      />
      {/* Absolutely‐positioned calories text: */}
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          top: 0,
          left: 0,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#FFF",
            fontSize: 28,
            fontWeight: "800",
            lineHeight: 32,
          }}
        >
          {calories}
        </Text>
        <Text
          style={{
            color: "#2563EB",
            fontSize: 12,
            fontWeight: "600",
            marginTop: -4,
          }}
        >
          calories
        </Text>
      </View>
    </View>
  );
}

export default function ResultsScreen() {
  const router = useRouter();
  const { photo }: any = useLocalSearchParams() || {};
  const imageUri =
    photo?.uri ||
    "https://mealpractice.b-cdn.net/36854196028444672/mediterranean-beef-and-rice-bowl-with-tzatziki-sauce-bnn6KT8m7Q.webp";

  return (
    <View className="flex-1 bg-black p-4 pt-14">
      {/* Photo & Title */}
      <Image
        source={{ uri: imageUri }}
        className="w-full h-56 rounded-xl mb-4"
        style={{ resizeMode: "cover" }}
      />
      <ScrollView>
        <Text className="text-white text-2xl font-bold mb-1">
          Grilled Beef Rice Bowl
        </Text>
        <View className="flex-row items-center mb-4">
          <FontAwesome5 name="fire" size={18} color="#fde047" />
          <Text className="text-white font-bold text-lg ml-2">
            {macros.calories} calories
          </Text>
        </View>

        {/* Calories & Macro Pills Card */}
        <View
          className="bg-[#232425] rounded-2xl flex-row p-3 shadow-lg mb-4"
          style={{
            width: screenWidth - 32,
            alignSelf: "center",
          }}
        >
          {/* Donut */}
          <MacroDonut
            protein={macros.protein}
            carbs={macros.carbs}
            fats={macros.fats}
            calories={macros.calories}
          />

          {/* Macro pills */}
          <View className="flex-1 justify-center space-y-3 ml-4">
            {/* Protein */}
            <View className="flex-row items-center bg-[#23161d] border-2 border-[#F43F5E] rounded-xl px-4 py-2 mb-2 shadow">
              <Text className="text-white text-lg font-extrabold mr-1">28</Text>
              <Text className="text-gray-300 text-base font-bold mr-2">g</Text>
              <Text className="flex-1 text-[#F43F5E] font-bold text-base">
                Protein
              </Text>
              <MaterialIcons name="edit" size={20} color="#b0b0b0" />
            </View>
            {/* Carbs */}
            <View className="flex-row items-center bg-[#23210f] border-2 border-[#FACC15] rounded-xl px-4 py-2 mb-2 shadow">
              <Text className="text-white text-lg font-extrabold mr-1">70</Text>
              <Text className="text-gray-300 text-base font-bold mr-2">g</Text>
              <Text className="flex-1 text-[#FACC15] font-bold text-base">
                Carbs
              </Text>
              <MaterialIcons name="edit" size={20} color="#b0b0b0" />
            </View>
            {/* Fats */}
            <View className="flex-row items-center bg-[#16232a] border-2 border-[#0EA5E9] rounded-xl px-4 py-2 shadow">
              <Text className="text-white text-lg font-extrabold mr-1">22</Text>
              <Text className="text-gray-300 text-base font-bold mr-2">g</Text>
              <Text className="flex-1 text-[#0EA5E9] font-bold text-base">
                Fats
              </Text>
              <MaterialIcons name="edit" size={20} color="#b0b0b0" />
            </View>
          </View>
        </View>

        {/* Ingredients Card */}
        <View className="bg-gray-900 rounded-2xl p-4 mb-4 shadow-lg">
          <View className="flex-row justify-between mb-2">
            <Text className="text-white text-lg font-bold">Ingredients</Text>
            <Text className="text-gray-400">5 items</Text>
          </View>
          <View className="flex-wrap flex-row">
            {ingredients.map((ing, i) => (
              <View
                key={i}
                className="bg-gray-800 rounded-lg px-3 py-2 mr-2 mb-2"
              >
                <Text className="text-white">
                  {ing.name}
                  <Text className="text-gray-400"> {ing.kcal} kcal</Text>
                  <Text className="text-blue-400"> ({ing.pct}%)</Text>
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Nutritional Profile Card */}
        <View className="bg-gray-900 rounded-2xl p-4 mb-6 shadow-lg">
          <Text className="text-white text-lg font-bold mb-3">
            Nutritional Profile
          </Text>
          <View className="flex-row items-center mb-4">
            <FontAwesome5 name="leaf" size={20} color="#22c55e" />
            <Text className="text-white ml-2">
              Dietary Fiber <Text className="text-green-300 font-bold">7g</Text>{" "}
              <Text className="text-green-300">(25% daily value)</Text>
            </Text>
            <View className="ml-auto bg-gray-800 p-2 rounded-full">
              <Text className="text-green-300 font-bold text-sm">25%</Text>
            </View>
          </View>

          {/* Vitamins Section */}
          <Text className="text-white text-base font-bold mb-2">Vitamins</Text>
          {vitamins.map((v, i) => (
            <View
              key={i}
              className="flex-row items-center bg-gray-800 rounded-xl p-3 mb-2 shadow"
            >
              <FontAwesome5 name={v.icon as any} size={20} color="#fde047" />
              <View className="ml-3 flex-1">
                <Text className="text-white font-semibold">{v.name}</Text>
                <Text className="text-yellow-400">
                  {v.val}
                  {v.unit} ({v.pct}% daily value)
                </Text>
              </View>
              <View className="bg-gray-700 p-2 rounded-full">
                <Text className="text-yellow-400 font-bold">{v.pct}%</Text>
              </View>
            </View>
          ))}

          {/* Minerals Section */}
          <Text className="text-white text-base font-bold mb-2 mt-4">
            Minerals
          </Text>
          {minerals.map((m, i) => (
            <View
              key={i}
              className="flex-row items-center bg-gray-800 rounded-xl p-3 mb-2 shadow"
            >
              <FontAwesome5 name={m.icon as any} size={20} color="#38bdf8" />
              <View className="ml-3 flex-1">
                <Text className="text-white font-semibold">{m.name}</Text>
                <Text className="text-blue-300">
                  {m.val}
                  {m.unit} ({m.pct}% daily value)
                </Text>
              </View>
              <View className="bg-gray-700 p-2 rounded-full">
                <Text className="text-blue-300 font-bold">{m.pct}%</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Add to Log Button */}
        <TouchableOpacity
          className="bg-yellow-400 rounded-full py-4 items-center mb-20 shadow-md"
          onPress={() => router.push("/HomeScreens/AnalyticsScreen")}
        >
          <Text className="text-black font-bold text-lg">Add to Log</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
