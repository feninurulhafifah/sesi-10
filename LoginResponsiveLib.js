import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions } from "react-native";

export default function LoginResponsiveLib() {
  const { width } = Dimensions.get("window");

  // Tentukan breakpoint
  const isSmall = width <= 360;
  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  // Style dinamis berdasarkan breakpoint
  const containerStyle = [
    styles.container,
    isSmall && styles.containerSmall,
    isTablet && styles.containerTablet,
    isDesktop && styles.containerDesktop,
  ];

  const titleStyle = [
    styles.title,
    isSmall && styles.titleSmall,
    isTablet && styles.titleTablet,
    isDesktop && styles.titleDesktop,
  ];

  const inputStyle = [
    styles.input,
    isSmall && styles.inputSmall,
    isTablet && styles.inputTablet,
    isDesktop && styles.inputDesktop,
  ];

  const buttonStyle = [
    styles.button,
    isSmall && styles.buttonSmall,
    isTablet && styles.buttonTablet,
    isDesktop && styles.buttonDesktop,
  ];

  const buttonTextStyle = [
    styles.buttonText,
    isSmall && styles.buttonTextSmall,
    isTablet && styles.buttonTextTablet,
    isDesktop && styles.buttonTextDesktop,
  ];

  const noteStyle = [
    styles.note,
    isSmall && styles.noteSmall,
    isTablet && styles.noteTablet,
    isDesktop && styles.noteDesktop,
  ];

  return (
    <View style={containerStyle}>
      <Text style={titleStyle}>Login Responsif (Library)</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#555"
        style={inputStyle}
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor="#555"
        secureTextEntry
        style={inputStyle}
      />

      <TouchableOpacity style={buttonStyle}>
        <Text style={buttonTextStyle}>MASUK</Text>
      </TouchableOpacity>
    </View>
  );
}

// Base styles
const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
    alignItems: "center",
    backgroundColor: "#E3F2FD",
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0D47A1",
    marginBottom: 35,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 18,
    marginBottom: 18,
    fontSize: 16,
    elevation: 2,
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#1976d2",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  note: {
    marginTop: 20,
    fontSize: 12,
    color: "#0D47A1",
  },
  // Mobile kecil (≤360px)
  containerSmall: {
    paddingTop: 60,
    paddingHorizontal: 15,
  },
  titleSmall: {
    fontSize: 20,
    marginBottom: 25,
  },
  inputSmall: {
    height: 45,
    fontSize: 14,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  buttonSmall: {
    height: 45,
  },
  buttonTextSmall: {
    fontSize: 16,
  },
  noteSmall: {
    fontSize: 11,
  },
  // Tablet (≥768px)
  containerTablet: {
    paddingTop: 100,
    paddingHorizontal: "15%",
  },
  titleTablet: {
    fontSize: 32,
    marginBottom: 45,
  },
  inputTablet: {
    height: 60,
    fontSize: 20,
    paddingHorizontal: 25,
    marginBottom: 25,
  },
  buttonTablet: {
    height: 60,
  },
  buttonTextTablet: {
    fontSize: 22,
  },
  noteTablet: {
    fontSize: 16,
  },
  // Desktop (≥1024px)
  containerDesktop: {
    paddingTop: 120,
    paddingHorizontal: "25%",
  },
  titleDesktop: {
    fontSize: 36,
    marginBottom: 50,
  },
  inputDesktop: {
    height: 65,
    fontSize: 22,
    paddingHorizontal: 30,
    marginBottom: 30,
  },
  buttonDesktop: {
    height: 65,
  },
  buttonTextDesktop: {
    fontSize: 24,
  },
  noteDesktop: {
    fontSize: 18,
  },
});

