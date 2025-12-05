import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default function LoginResponsive() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Responsif</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#555"
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor="#555"
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>MASUK</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
    alignItems: "center",
    backgroundColor: "#E3F2FD",
    flex: 1,
    paddingHorizontal: width * 0.08,   // padding 8% layar
  },

  title: {
    fontSize: width * 0.075,           // responsif
    fontWeight: "800",
    color: "#0D47A1",
    marginBottom: 35,
  },

  input: {
    width: "100%",                     // penuh
    height: width * 0.14,              // proporsional
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 18,
    marginBottom: 18,
    fontSize: width * 0.045,           // responsif
    elevation: 2,
  },

  button: {
    width: "100%",                     // penuh
    height: width * 0.14,
    backgroundColor: "#1976d2",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },

  buttonText: {
    color: "#fff",
    fontSize: width * 0.05,            // responsif
    fontWeight: "700",
  },

  note: {
    marginTop: 20,
    fontSize: width * 0.035,
    color: "#0D47A1",
  },
});
