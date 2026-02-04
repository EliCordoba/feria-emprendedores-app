import { View, Text, StyleSheet, Pressable, Image } from "react-native";

export default function EmprendedorItem({ item, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {/* Miniatura */}
      {item.imagen ? (
        <Image source={{ uri: item.imagen }} style={styles.imagen} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>📷</Text>
        </View>
      )}

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text style={styles.categoria}>{item.categoria}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,

    // 🌫️ Sombra
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },

  imagen: {
    width: 60,
    height: 60,
    borderRadius: 30, // 🔵 redonda
    marginRight: 12,
  },

  placeholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#EAEAEA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  placeholderText: {
    fontSize: 24,
  },

  info: {
    flex: 1,
  },

  nombre: {
    fontSize: 16,
    fontWeight: "bold",
  },

  categoria: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
});
