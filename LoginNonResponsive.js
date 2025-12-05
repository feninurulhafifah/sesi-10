import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function LoginNonResponsive() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login (Tidak Responsif)</Text>

      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>MASUK</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    flex: 1,
  },

  title: {
    fontSize: 28,           // FIXED
    marginBottom: 20,
    fontWeight: "700",
  },

  input: {
    width: 300,             // FIXED
    height: 50,             // FIXED
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 18,           // FIXED
  },

  button: {
    width: 300,             // FIXED
    height: 50,             // FIXED
    borderRadius: 10,
    backgroundColor: "#1976d2",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,           // FIXED
    fontWeight: "700",
  },
});
