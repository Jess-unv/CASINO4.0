// screens/EditProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EditProfileScreen({ navigation, route }) {
  // Datos del usuario (en una app real vendrían de una base de datos o estado global)
  const [userData, setUserData] = useState({
    name: 'Usuario Demo',
    email: 'usuario@demo.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Estado para el modal personalizado
  const [modalVisible, setModalVisible] = useState(false);
  const [modalData, setModalData] = useState({ 
    title: '', 
    message: '', 
    type: 'info',
    onConfirm: null 
  });

  // Función para mostrar modales personalizados
  const showCustomAlert = (title, message, type = 'info', onConfirm = null) => {
    setModalData({ title, message, type, onConfirm });
    setModalVisible(true);
  };

  const handleSaveChanges = () => {
    // Validaciones básicas
    if (!userData.name.trim()) {
      showCustomAlert('Error', 'El nombre no puede estar vacío', 'error');
      return;
    }

    if (!userData.email.trim()) {
      showCustomAlert('Error', 'El email no puede estar vacío', 'error');
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      showCustomAlert('Error', 'Por favor ingresa un email válido', 'error');
      return;
    }

    // Validación de contraseña si se intenta cambiar
    if (userData.newPassword || userData.confirmPassword || userData.currentPassword) {
      if (!userData.currentPassword) {
        showCustomAlert('Error', 'Debes ingresar tu contraseña actual para hacer cambios', 'error');
        return;
      }

      if (userData.newPassword.length < 6) {
        showCustomAlert('Error', 'La nueva contraseña debe tener al menos 6 caracteres', 'error');
        return;
      }

      if (userData.newPassword !== userData.confirmPassword) {
        showCustomAlert('Error', 'Las contraseñas nuevas no coinciden', 'error');
        return;
      }
    }

    // Simular guardado de cambios
    showCustomAlert(
      '¡Éxito!', 
      'Tu perfil ha sido actualizado exitosamente', 
      'success',
      () => navigation.goBack()
    );
  };

  const handleCancel = () => {
    showCustomAlert(
      'Cancelar Cambios', 
      '¿Estás seguro de que quieres descartar los cambios?', 
      'warning',
      () => navigation.goBack()
    );
  };

  // Modal personalizado
  const CustomModal = () => (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[
          styles.modalContainer,
          {
            backgroundColor: modalData.type === 'error' ? '#8B0000' : 
                            modalData.type === 'warning' ? '#8B7500' : '#006400',
            borderColor: modalData.type === 'error' ? '#FF6B6B' : 
                        modalData.type === 'warning' ? '#FFD700' : '#32CD32'
          }
        ]}>
          <View style={styles.modalHeader}>
            <Ionicons 
              name={
                modalData.type === 'error' ? 'close-circle' : 
                modalData.type === 'warning' ? 'warning' : 'checkmark-circle'
              } 
              size={50} 
              color="#FFD700" 
            />
            <Text style={styles.modalTitle}>{modalData.title}</Text>
          </View>
          
          <Text style={styles.modalMessage}>{modalData.message}</Text>
          
          <View style={styles.modalButtonsContainer}>
            {(modalData.type === 'warning' || modalData.type === 'error') && (
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
            )}
            
            <TouchableOpacity 
              style={[
                styles.modalButton,
                modalData.type === 'success' ? styles.modalButtonSuccess :
                modalData.type === 'warning' ? styles.modalButtonWarning :
                styles.modalButtonError
              ]}
              onPress={() => {
                setModalVisible(false);
                if (modalData.onConfirm) {
                  modalData.onConfirm();
                }
              }}
            >
              <Text style={styles.modalButtonText}>
                {modalData.type === 'warning' ? 'Sí, Cancelar' : 'OK'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleCancel}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editar Perfil</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollContainer}>
        {/* Información Personal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información Personal</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nombre de Usuario</Text>
            <TextInput
              style={styles.input}
              value={userData.name}
              onChangeText={(text) => setUserData({...userData, name: text})}
              placeholder="Ingresa tu nombre"
              placeholderTextColor="#888"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Correo Electrónico</Text>
            <TextInput
              style={styles.input}
              value={userData.email}
              onChangeText={(text) => setUserData({...userData, email: text})}
              placeholder="Ingresa tu email"
              placeholderTextColor="#888"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Cambio de Contraseña */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cambiar Contraseña</Text>
          <Text style={styles.sectionSubtitle}>
            Deja estos campos vacíos si no quieres cambiar tu contraseña
          </Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contraseña Actual</Text>
            <TextInput
              style={styles.input}
              value={userData.currentPassword}
              onChangeText={(text) => setUserData({...userData, currentPassword: text})}
              placeholder="Ingresa tu contraseña actual"
              placeholderTextColor="#888"
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nueva Contraseña</Text>
            <TextInput
              style={styles.input}
              value={userData.newPassword}
              onChangeText={(text) => setUserData({...userData, newPassword: text})}
              placeholder="Ingresa nueva contraseña"
              placeholderTextColor="#888"
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirmar Contraseña</Text>
            <TextInput
              style={styles.input}
              value={userData.confirmPassword}
              onChangeText={(text) => setUserData({...userData, confirmPassword: text})}
              placeholder="Confirma tu nueva contraseña"
              placeholderTextColor="#888"
              secureTextEntry
            />
          </View>
        </View>

        {/* Botones de acción */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={handleCancel}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.saveButton}
            onPress={handleSaveChanges}
          >
            <Text style={styles.saveButtonText}>Guardar Cambios</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal personalizado */}
      <CustomModal />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B0000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: '#800000',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 5,
  },
  placeholder: {
    width: 32,
  },
  scrollContainer: {
    flex: 1,
    padding: 15,
  },
  section: {
    backgroundColor: '#800000',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  sectionTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  sectionSubtitle: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 15,
    opacity: 0.8,
    fontStyle: 'italic',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#8B0000',
    borderRadius: 10,
    padding: 15,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#B22222',
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#32CD32',
    padding: 15,
    borderRadius: 10,
    marginLeft: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  saveButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Estilos para el modal personalizado
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 20,
  },
  modalContainer: {
    width: '85%',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 3,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 15,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    marginTop: 15,
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  modalMessage: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
    fontWeight: '500',
  },
  modalButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 10,
  },
  modalButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFD700',
    minWidth: 100,
    alignItems: 'center',
  },
  modalButtonCancel: {
    backgroundColor: '#8B0000',
  },
  modalButtonSuccess: {
    backgroundColor: '#006400',
  },
  modalButtonWarning: {
    backgroundColor: '#8B7500',
  },
  modalButtonError: {
    backgroundColor: '#8B0000',
  },
  modalButtonText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});