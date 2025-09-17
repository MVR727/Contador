import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Button from "./components/Button";
import Input from "./components/Input";

export default function Home() {
  const [count, setCount] = useState(0);
  const [limit, setLimit] = useState(10);

  // Carregar dados
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCount = await AsyncStorage.getItem("count");
        const savedLimit = await AsyncStorage.getItem("limit");
        if (savedCount !== null) setCount(parseInt(savedCount));
        if (savedLimit !== null) setLimit(parseInt(savedLimit));
      } catch (e) {
        console.log("Erro ao carregar dados", e);
      }
    };
    loadData();
  }, []);

  // Salvar dados
  useEffect(() => {
    AsyncStorage.setItem("count", count.toString());
    AsyncStorage.setItem("limit", limit.toString());
  }, [count, limit]);

  const increment = () => {
    if (count < limit) setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contador de Pessoas</Text>

      <Text style={[styles.counter, count >= limit ? styles.alertText : null]}>
        {count}
      </Text>

      <View style={styles.buttonRow}>
        <Button label="-" onPress={decrement} />
        <Button label="+" onPress={increment} />
      </View>

      <Input limit={limit} setLimit={setLimit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  counter: {
    fontSize: 70,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  alertText: {
    color: "red",
  },
  buttonRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
});
