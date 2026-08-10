import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import { useRef } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionTitle}>ThatPLACE</Text>

        <Text style={styles.permissionText}>
          사진을 촬영하려면{"\n"}
          카메라 권한이 필요합니다.
        </Text>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >
          <Text style={styles.permissionButtonText}>카메라 사용하기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current) {
      return;
    }

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        console.log("위치 권한이 거부되었습니다.");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});

      const photo = await cameraRef.current.takePictureAsync();

      console.log("사진:", photo?.uri);

      console.log("위도:", location.coords.latitude);
      console.log("경도:", location.coords.longitude);

      console.log("촬영 시간:", new Date().toISOString());
    } catch (error) {
      console.error("사진 촬영 실패:", error);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back">
        <View style={styles.overlay}>
          {/* 상단 */}
          <View style={styles.header}>
            <Text style={styles.logo}>ThatPLACE</Text>
          </View>

          {/* 하단 */}
          <View style={styles.bottom}>
            <TouchableOpacity style={styles.shutterOuter} onPress={takePhoto}>
              <View style={styles.shutterInner} />
            </TouchableOpacity>
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },

  camera: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    justifyContent: "space-between",
  },

  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
  },

  logo: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
  },

  bottom: {
    alignItems: "center",
    paddingBottom: 50,
  },

  shutterOuter: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  shutterInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: "black",
  },

  permissionContainer: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  permissionTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
  },

  permissionText: {
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },

  permissionButton: {
    backgroundColor: "black",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
  },

  permissionButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
