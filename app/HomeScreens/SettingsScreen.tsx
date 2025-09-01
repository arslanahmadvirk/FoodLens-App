// screens/Settings/SettingsScreen.tsx

import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import "../../global.css";

function SettingRow({
  icon,
  label,
  subLabel,
  onPress,
}: {
  icon: React.ComponentProps<typeof FontAwesome5>["name"];
  label: string;
  subLabel?: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-gray-800 rounded-xl p-4 flex-row items-center shadow-md mb-3"
    >
      <FontAwesome5 name={icon} size={20} color="#fde047" className="mr-4" />
      <View className="flex-1">
        <Text className="text-white font-medium text-base ml-1.5">{label}</Text>
        {subLabel && (
          <Text className="text-gray-500 text-xs mt-0.5 ml-1.5">
            {subLabel}
          </Text>
        )}
      </View>
      <MaterialIcons name="chevron-right" size={24} color="#555" />
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const [name, setName] = useState<string>("");
  const [imageUri, setImageUri] = useState<string | null>(null);

  // request media library permissions
  useEffect(() => {
    (async () => {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission required",
          "Allow access to your photos to upload a profile picture."
        );
      }
    })();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      aspect: [1, 1],
      allowsEditing: true,
      quality: 0.7,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            /* TODO: perform logout */
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View className="flex-1 bg-black">
      {/* Settings Heading */}
      <View className="px-4 pt-12 pb-4">
        <Text className="text-white text-3xl font-bold">Settings</Text>
      </View>

      <ScrollView className="px-4 space-y-6">
        {/* Profile Section */}
        <Text className="text-gray-400 uppercase text-xs mb-2">Profile</Text>
        <View className="flex-row items-center mb-4">
          <TouchableOpacity onPress={pickImage}>
            <View className="w-20 h-20 rounded-full bg-gray-800 overflow-hidden items-center justify-center shadow-lg">
              {imageUri ? (
                <Image source={{ uri: imageUri }} className="w-full h-full" />
              ) : (
                <FontAwesome5 name="user-circle" size={64} color="#555" />
              )}
            </View>
          </TouchableOpacity>
          <View className="flex-1 ml-4">
            <Text className="text-gray-300 mb-1">Your Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="#555"
              className="text-white text-lg font-semibold border-b border-gray-700 pb-1"
            />
          </View>
        </View>

        {/* Profile & Goals */}
        <Text className="text-gray-400 uppercase text-xs mb-2">
          Profile & Goals
        </Text>
        <SettingRow
          icon="bullseye"
          label="Set Daily Calorie Goal"
          onPress={() => {}}
        />
        <SettingRow
          icon="user-cog"
          label="Manage Dietary Preferences"
          onPress={() => {}}
        />

        {/* Data & Privacy */}
        <Text className="text-gray-400 uppercase text-xs mt-6 mb-2">
          Data & Privacy
        </Text>
        <SettingRow
          icon="file-export"
          label="Export My Data"
          onPress={() => {}}
        />
        <SettingRow
          icon="trash-alt"
          label="Delete My Data"
          subLabel="This cannot be undone"
          onPress={() => {}}
        />
        <SettingRow
          icon="shield-alt"
          label="Privacy Mode"
          subLabel="Hide sensitive info in feed"
          onPress={() => {}}
        />

        {/* Integrations */}
        <Text className="text-gray-400 uppercase text-xs mt-6 mb-2">
          Integrations
        </Text>
        <SettingRow
          icon="apple-alt"
          label="Connect to Apple Health"
          onPress={() => {}}
        />
        <SettingRow
          icon="google"
          label="Connect to Google Fit"
          onPress={() => {}}
        />

        {/* Help & About */}
        <Text className="text-gray-400 uppercase text-xs mt-6 mb-2">
          Help & About
        </Text>
        <SettingRow
          icon="life-ring"
          label="Support & Feedback"
          onPress={() => {}}
        />
        <SettingRow
          icon="info-circle"
          label="About FoodLens"
          subLabel="v1.0.0"
          onPress={() => {}}
        />

        {/* Logout Button */}
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-600 py-3 rounded-lg items-center mt-6 mb-12 shadow-md"
        >
          <Text className="text-white font-bold text-base">Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
