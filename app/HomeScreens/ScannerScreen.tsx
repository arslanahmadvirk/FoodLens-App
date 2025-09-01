import { MaterialIcons } from "@expo/vector-icons";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function ScannerScreen({ navigation }: any) {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);
  const router = useRouter();

  if (!permission) {
    // Permissions loading
    return <View />;
  }
  if (!permission.granted) {
    // Ask for permissions
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white text-center mb-4">
          We need your permission to use the camera
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-yellow-400 rounded-lg px-8 py-3"
        >
          <Text className="text-black font-bold">Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const snap = async () => {
    if (cameraRef.current) {
      // CameraView uses .takePhotoAsync
      const photo = await cameraRef.current.takePictureAsync();
      console.log(photo);

      router.push({
        pathname: "/screens/ResultsScreen",
        params: { photo: null },
      });
    }
  };

  const toggleCameraFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  return (
    <View className="flex-1 bg-black">
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing={facing}
        // enableZoomGesture
      >
        <View className="absolute bottom-14 w-full flex-row justify-center">
          <TouchableOpacity
            onPress={snap}
            className="bg-yellow-400 rounded-full p-5 mx-3"
          >
            <MaterialIcons name="camera-alt" size={32} color="#222" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={toggleCameraFacing}
            className="bg-gray-800 rounded-full p-5 mx-3"
          >
            <MaterialIcons name="flip-camera-android" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}
