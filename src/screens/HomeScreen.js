import { View, FlatList, StyleSheet, Pressable, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import {
  fetchEmprendedores,
  seleccionarEmprendedor,
} from "../redux/emprendedoresSlice";

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();

  const emprendedores = useSelector(
    (state) => state.emprendedores.lista
  );

  useEffect(() => {
    dispatch(fetchEmprendedores());
  }, []);

  const irADetalle = (item) => {
    dispatch(seleccionarEmprendedor(item));
    navigation.navigate("Detalle");
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={emprendedores}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => irADetalle(item)}>
            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text>{item.categoria}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    padding: 16,
    margin: 12,
    backgroundColor: "#8be08b",
    borderRadius: 8,
  },
  nombre: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
