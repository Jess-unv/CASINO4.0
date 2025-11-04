// src/screens/LoginScreen.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
  ScrollView,
  Dimensions,
  Image,
  ActivityIndicator,
} from "react-native";
import { Video } from "expo-av";
import Ionicons from "@expo/vector-icons/Ionicons";
import { supabase } from "../config/supabase";
import { signInWithBiometrics } from "../utils/biometrics";

const { width } = Dimensions.get("window");

// Dominios de email válidos
const dominiosValidos = [
  'gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com',
  'protonmail.com', 'aol.com', 'live.com', 'msn.com', 'yandex.com'
];

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const videoRef = useRef(null);

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      return "Formato de email inválido";
    }
    
    const dominio = email.split('@')[1].toLowerCase();
    if (!dominiosValidos.includes(dominio)) {
      return `Dominio no válido. Usa: ${dominiosValidos.join(', ')}`;
    }
    
    return null;
  };

  const handleLogin = async () => {
    if (!email || !password) {
      return showAlert("Por favor ingresa tu email y contraseña.");
    }

    const errorEmail = validarEmail(email);
    if (errorEmail) {
      return showAlert(errorEmail);
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw new Error(error.message);

      showAlert("Inicio de sesión exitoso");
      setTimeout(() => navigation.navigate("Main"), 1500);
    } catch (e) {
      showAlert(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    const result = await signInWithBiometrics();
    if (result.ok) {
      showAlert("✅ Autenticación biométrica exitosa");
      setTimeout(() => navigation.navigate("Main"), 1500);
    } else {
      showAlert(result.error);
    }
  };

  const showAlert = (msg) => {
    setModalMessage(msg);
    setModalVisible(true);
  };

  return (
    <View style={styles.background}>
      <Video
        ref={videoRef}
        source={require("../assets/fondologin.mp4")}
        style={styles.videoBackground}
        resizeMode="cover"
        shouldPlay
        isLooping
        isMuted
      />

      {/* Overlay más claro para ver mejor el video */}
      <View style={styles.overlay} />

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.container}>
          
          {/* Encabezado japonés con brillo */}
          <View style={styles.headerContainer}>
            <View style={styles.titleGlow}>
              <Text style={styles.japaneseTitle}>招きカジノ</Text>
            </View>
            <View style={styles.subtitleGlow}>
              <Text style={styles.englishTitle}>MANEKI CASINO</Text>
            </View>
            <View style={styles.dividerGlow}>
              <View style={styles.divider} />
            </View>
          </View>

          {/* Logo principal más grande */}
          <View style={styles.logoContainer}>
            <View style={styles.logoWrapper}>
              <View style={styles.logoGlow}>
                <Image
                  source={require("../assets/logologin.png")}
                  style={styles.logo}
                />
              </View>
            </View>
          </View>

          <View style={styles.welcomeGlow}>
            <Text style={styles.subtitle}>Bienvenido</Text>
          </View>

          {/* Formulario de login con mejor contraste */}
          <View style={styles.formContainer}>
            {/* Email */}
            <View style={styles.inputGlowContainer}>
              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={22} color="#FF6B6B" />
                <TextInput
                  style={styles.input}
                  placeholder="Correo Electrónico"
                  placeholderTextColor="#DDD"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            {/* Contraseña */}
            <View style={styles.inputGlowContainer}>
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={22} color="#FF6B6B" />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  placeholderTextColor="#DDD"
                  secureTextEntry={!showPass}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                  <Ionicons
                    name={showPass ? "eye-outline" : "eye-off-outline"}
                    size={22}
                    color="#FF6B6B"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Botón de inicio de sesión */}
            <TouchableOpacity
              style={styles.loginButtonGlow}
              onPress={handleLogin}
              disabled={loading}
            >
              <View style={styles.loginButton}>
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Text style={styles.loginButtonText}>INICIAR SESIÓN</Text>
                  </>
                )}
              </View>
            </TouchableOpacity>

            {/* Botón de huella digital */}
            <TouchableOpacity
              style={styles.biometricButtonGlow}
              onPress={handleBiometricLogin}
            >
              <View style={styles.biometricButton}>
                <Ionicons name="finger-print" size={24} color="#FF6B6B" />
                <Text style={styles.biometricButtonText}>
                  Huella Digital
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Enlace a registro */}
          <View style={styles.footerContainer}>
            <View style={styles.registerGlow}>
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.registerLink}>
                  ¿No tienes cuenta? Regístrate aquí
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Modal de alerta */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Maneki Casino</Text>
            <Text style={styles.modalMessage}>{modalMessage}</Text>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.modalButton}
            >
              <Text style={styles.modalButtonText}>Entendido</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { 
    flex: 1,
    backgroundColor: "#000000"
  },
  videoBackground: {
    position: "absolute",
    top: 0, 
    left: 0, 
    right: 0, 
    bottom: 0,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  container: {
    alignItems: "center",
    padding: 25,
    paddingTop: 60,
    minHeight: "100%"
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  // Efectos de brillo para el encabezado
  titleGlow: {
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  japaneseTitle: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FF0000", // Rojo más brillante
    fontFamily: Platform.OS === 'ios' ? 'Hiragino Mincho ProN' : 'serif',
    textShadowColor: "#FF6B6B",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    marginBottom: 8,
  },
  subtitleGlow: {
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  englishTitle: {
    fontSize: 20,
    color: "#FFD700", // Dorado más brillante
    fontWeight: "300",
    letterSpacing: 4,
    marginBottom: 12,
  },
  dividerGlow: {
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 6,
  },
  divider: {
    width: 140,
    height: 3,
    backgroundColor: "#FF0000", // Rojo más brillante
    borderRadius: 2,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  logoWrapper: {
    alignItems: "center",
  },
  logoGlow: {
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 15,
  },
  logo: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 4,
    borderColor: "#FF0000", // Borde más brillante
    backgroundColor: "rgba(26, 26, 26, 0.7)", // Menos transparente para mejor contraste
  },
  welcomeGlow: {
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  subtitle: {
    color: "#FFD700", // Dorado más brillante
    fontSize: 18,
    marginBottom: 35,
    fontWeight: "300",
  },
  formContainer: {
    width: "100%",
    backgroundColor: "rgba(26, 26, 26, 0.8)", // Menos transparente para mejor contraste
    borderRadius: 16,
    padding: 25,
    borderWidth: 2,
    borderColor: "rgba(255, 0, 0, 0.5)",
    marginBottom: 25,
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  // Contenedor de brillo para inputs
  inputGlowContainer: {
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)", // Más opaco para mejor contraste
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(255, 107, 107, 0.6)", // Borde más visible
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    color: "#FFF", // Texto blanco puro
    fontSize: 16,
    marginLeft: 10,
    paddingVertical: 4,
    fontWeight: "500",
  },
  // Efectos de brillo para botones
  loginButtonGlow: {
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 15,
    marginTop: 10,
  },
  loginButton: {
    backgroundColor: "#8B0000",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
    borderWidth: 2,
    borderColor: "#FF6B6B",
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  biometricButtonGlow: {
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: 10,
  },
  biometricButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(139, 0, 0, 0.1)",
    borderWidth: 2,
    borderColor: "#FF6B6B",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  biometricButtonText: {
    color: "#FF6B6B",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 8,
  },
  footerContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  registerGlow: {
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  registerLink: {
    color: "#FFD700", // Dorado más brillante
    fontSize: 16,
    textDecorationLine: "underline",
    fontWeight: "500",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  modalContainer: {
    backgroundColor: "rgba(26, 26, 26, 0.95)",
    padding: 30,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#8B0000",
    alignItems: "center",
    maxWidth: width * 0.85,
  },
  modalTitle: {
    color: "#8B0000",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  modalMessage: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 25,
    textAlign: "center",
    lineHeight: 22,
  },
  modalButton: {
    backgroundColor: "#8B0000",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  modalButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});