import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  city?: string;
}

export default function AddReport() {
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const router = useRouter();

  const getLocation = async () => {
    try {
      setLoadingLocation(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permiso denegado", "No se pudo acceder a la ubicación");
        return;
      }
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const addressResponse = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      let readableAddress = `${loc.coords.latitude.toFixed(4)}, ${loc.coords.longitude.toFixed(4)}`;
      let city = "";

      if (addressResponse.length > 0) {
        const a = addressResponse[0];
        const parts = [
          [a.street, a.streetNumber ? `#${a.streetNumber}` : ""].filter(Boolean).join(" "),
          a.city || a.subregion,
          a.region,
        ].filter(Boolean);
        readableAddress = parts.join(", ") || readableAddress;
        city = (a.city || a.subregion || a.region || "").toString();
      }

      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        address: readableAddress,
        city,
      });
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "No se pudo obtener la ubicación");
    } finally {
      setLoadingLocation(false);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permiso denegado", "No se pudo acceder a tu galería");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
    }
  };

  const submitReport = () => {
    if (!description.trim()) return Alert.alert("Falta descripción", "Describe el problema");
    if (!image) return Alert.alert("Falta imagen", "Agrega una imagen");
    if (!location) return Alert.alert("Falta ubicación", "Actualiza tu ubicación");

    const newReport = {
      id: Date.now(),
      user: "Usuario Actual",
      location: location.address,
      city: location.city,
      description: description.trim(),
      image,
      time: "Hace un momento",
    };

    console.log("Nuevo reporte:", newReport);
    router.back();
    router.push({ pathname: "/", params: { newReport: JSON.stringify(newReport) } });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F6F7" }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Título (opcional, si tu header lo pone, quítalo) */}
        <Text style={styles.title}>Nuevo Reporte</Text>

        {/* Ubicación */}
        <Text style={styles.sectionLabel}>📍 Ubicación</Text>
        <TouchableOpacity
          style={styles.locationBtn}
          onPress={getLocation}
          activeOpacity={0.85}
          disabled={loadingLocation}
        >
          {loadingLocation ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.locationBtnText}>Actualizar ubicación</Text>
          )}
        </TouchableOpacity>
        <Text style={styles.addressText}>
          {location?.address || "—"}
        </Text>

        {/* Imagen */}
        <Text style={[styles.sectionLabel, { marginTop: 20 }]}>📸 Imagen</Text>
        <TouchableOpacity style={styles.imagePicker} onPress={pickImage} activeOpacity={0.9}>
          {image ? (
            <Image source={{ uri: image }} style={styles.imagePreview} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderIcon}>📷</Text>
              <Text style={styles.imagePlaceholderText}>Toca para agregar imagen</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Descripción */}
        <Text style={[styles.sectionLabel, { marginTop: 20 }]}>📝 Descripción</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Describe el problema que quieres reportar..."
          placeholderTextColor="#9AA3AF"
          multiline
          value={description}
          onChangeText={setDescription}
          textAlignVertical="top"
        />

        {/* Enviar */}
        <TouchableOpacity
          style={[
            styles.submitBtn,
            (!description.trim() || !image || !location) && styles.submitBtnDisabled,
          ]}
          onPress={submitReport}
          disabled={!description.trim() || !image || !location}
          activeOpacity={0.85}
        >
          <Text style={styles.submitText}>Enviar Reporte</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  // Botón ubicación (azul)
  locationBtn: {
    backgroundColor: "#1677FF",
    height: 44,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  locationBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  addressText: {
    marginTop: 6,
    color: "#6B7280",
  },

  // Imagen (borde punteado)
  imagePicker: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#D1D5DB",
    borderRadius: 12,
    height: 180,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  imagePreview: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  imagePlaceholderIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  imagePlaceholderText: {
    color: "#9CA3AF",
    fontSize: 14,
  },

  // Descripción
  textArea: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    minHeight: 110,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 15,
    color: "#111827",
  },

  // Enviar (verde)
  submitBtn: {
    marginTop: 16,
    backgroundColor: "#22C55E",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtnDisabled: {
    backgroundColor: "#9ED8B6",
  },
  submitText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 0.2,
  },
});
