import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider } from "react-redux";
import { useEffect } from "react";
import { StyleSheet } from "react-native";

import HomeScreen from "./src/screens/HomeScreen";
import DetalleScreen from "./src/screens/DetalleScreen";

import store from "./src/redux/store";
import { initDB } from "./src/database/sqlite";

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    initDB()
      .then(() => console.log("SQLite lista"))
      .catch((err) => console.log("DB error", err));
  }, []);

  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: "Feria de Emprendedores" }}
          />
          <Stack.Screen
            name="Detalle"
            component={DetalleScreen}
            options={{ title: "Detalle del Emprendedor" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({});
