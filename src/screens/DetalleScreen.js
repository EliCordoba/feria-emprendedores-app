import { View, Text, StyleSheet, Button, Image, Animated } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import * as ImagePicker from "expo-image-picker";
import { useRef, useEffect } from "react";

import { actualizarEmprendedor } from "../redux/emprendedoresSlice";
import { insertEmprendedor } from "../database/sqlite";

export default function DetalleScreen() {
  const dispatch = useDispatch();
  const emprendedor = useSelector(
    (state) => state.emprendedores.seleccionado
  );

  // 🎬 animación
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    if (emprendedor?.imagen) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [emprendedor?.imagen]);

  const tomarFoto = async () => {
    if (!emprendedor) return;

    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.5,
      allowsEditing: true,
    });

    if (!result.canceled && result.assets?.length > 0) {
      const actualizado = {
        ...emprendedor,
        imagen: result.assets[0].uri,
      };

      dispatch(actualizarEmprendedor(actualizado));
      await insertEmprendedor(actualizado);
    }
  };

  if (!emprendedor) {
    return (
      <View style={styles.container}>
        <Text>No hay emprendedor seleccionado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{emprendedor.nombre}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>📂 Categoría</Text>
        <Text style={styles.valor}>{emprendedor.categoria}</Text>
      </View>

      <Button title="📸 Sacar foto" onPress={tomarFoto} />

      {emprendedor.imagen && (
        <Animated.View
          style={[
            styles.imageCard,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          <Image
            source={{ uri: emprendedor.imagen }}
            style={styles.imagen}
          />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffffff",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#6eea91",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,

    // 🌫️ sombra
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    color: "#777",
  },
  valor: {
    fontSize: 18,
    fontWeight: "bold",
  },
  imageCard: {
    marginTop: 20,
    borderRadius: 14,
    overflow: "hidden",

    // 🌫️ sombra imagen
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  imagen: {
    width: "100%",
    height: 230,
  },
});

