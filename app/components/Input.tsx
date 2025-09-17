import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

type InputProps = {
  limit: number;
  setLimit: (value: number) => void;
};

export default function Input({ limit, setLimit }: InputProps) {
  return (
    <View>
      <Text style={styles.label}>Definir limite máximo:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={limit.toString()}
        onChangeText={(text) => setLimit(parseInt(text) || 0)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 18,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    width: 100,
    textAlign: "center",
    fontSize: 18,
    marginTop: 5,
  },
});
