import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

const { width, height } = Dimensions.get("window");

export default function AnimatedLoginScreen() {
  const slideAnim = useRef(new Animated.Value(60)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Login form animation
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

    // Floating resume cards
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -15,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 15,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      {/* BACKGROUND RESUME TEMPLATES */}
      <Animated.View
        style={[
          styles.resumeCard,
          { transform: [{ translateY: floatAnim }, { rotate: "-8deg" }] },
        ]}
      />
      <Animated.View
        style={[
          styles.resumeCardSmall,
          {
            transform: [
              { translateY: Animated.multiply(floatAnim, -1) },
              { rotate: "6deg" },
            ],
          },
        ]}
      />

      {/* LOGIN FORM */}
      <Animated.View
        style={[
          styles.loginCard,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to your account</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#bbb"
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#bbb"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
    
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  resumeCard: {
    position: "absolute",
    width: width * 0.75,
    height: height * 0.28,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    top: 90,
    left: 25,
    zIndex: 1,
  },

  resumeCardSmall: {
    position: "absolute",
    width: width * 0.55,
    height: height * 0.22,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 14,
    bottom: 120,
    right: 20,
    zIndex: 1,
  },

  loginCard: {
    width: "85%",
    padding: 26,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    zIndex: 10,
  },

  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "#ddd",
    marginBottom: 20,
  },

  input: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: "rgba(255,255,255,0.18)",
    color: "#fff",
    marginBottom: 15,
  },

  button: {
    marginTop: 10,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#00c6ff",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "700",
  },
});

