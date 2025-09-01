// app/(onboard)/birthdate.tsx
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useOnboarding } from "../../contexts/OnboardingContext";

export default function BirthdateScreen() {
  const router = useRouter();
  const { data, setField } = useOnboarding();
  const [date, setDate] = useState<Date>(
    data.birthDate || new Date(1990, 0, 1)
  );
  const [showPicker, setShowPicker] = useState(false);

  // Format DD/MM/YYYY
  const formatted = `${String(date.getDate()).padStart(2, "0")}/${String(
    date.getMonth() + 1
  ).padStart(2, "0")}/${date.getFullYear()}`;

  const onChange = (_: any, selected?: Date) => {
    setShowPicker(false);
    if (selected) setDate(selected);
  };

  return (
    <View className="flex-1 bg-black px-6 pt-12">
      {/* Title */}
      <Text className="text-white text-2xl font-bold mb-2 text-center">
        When were you born?
      </Text>
      <Text className="text-gray-400 mb-6 text-center">
        This will calibrate your custom plan
      </Text>

      {/* Date “input” pill */}
      <View className="items-center mb-6">
        <TouchableOpacity
          onPress={() => setShowPicker(true)}
          className="bg-white rounded-full px-6 py-3"
        >
          <Text className="text-black font-semibold text-base">
            {formatted}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Conditionally show spinner */}
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="spinner"
          onChange={onChange}
          textColor="white"
        />
      )}

      {/* Spacer to push button down */}
      <View className="flex-1" />

      {/* Next button */}
      <TouchableOpacity
        onPress={() => {
          setField("birthDate", date);
          router.push("/(onboard)/desiredGoal");
        }}
        className="bg-yellow-400 rounded-full py-4 items-center mb-10"
      >
        <Text className="text-black font-bold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
}
