import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ImageBackground,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCoins } from '../context/CoinsContext';

export default function TransferScreen() {
  const { manekiCoins, subtractCoins, isLoading } = useCoins();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const recentContacts = [
    { id: 1, name: 'Juan Pérez', username: '@juanp' },
    { id: 2, name: 'María García', username: '@mariag' },
    { id: 3, name: 'Carlos López', username: '@carlosl' },
  ];

  const handleTransfer = () => {
    const transferAmount = parseFloat(amount);

    if (!recipient) {
      Alert.alert('Error', 'Ingresa el usuario del destinatario.');
      return;
    }
    if (!transferAmount || transferAmount <= 0) {
      Alert.alert('Error', 'Ingresa un monto válido.');
      return;
    }
    if (transferAmount < 10) {
      Alert.alert('Error', 'El monto mínimo de transferencia es $10.');
      return;
    }
    if (transferAmount > manekiCoins) {
      Alert.alert('Error', 'Fondos insuficientes.');
      return;
    }

    Alert.alert(
      'Confirmar Transferencia',
      `¿Enviar $${transferAmount.toFixed(2)} a ${recipient}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: async () => {
            try {
              subtractCoins(
                transferAmount,
                `Transferencia a ${recipient}${message ? `: ${message}` : ''}`
              );
              Alert.alert(
                'Transferencia Exitosa',
                `Has transferido $${transferAmount.toFixed(2)} a ${recipient}.`
              );
              setRecipient('');
              setAmount('');
              setMessage('');
            } catch (error) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFD700" />
        <Text style={styles.loadingText}>Cargando saldo...</Text>
      </View>
    );
  }

  // Formatear número con separadores de miles
  const formatCoins = (coins) => {
    return coins.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <ImageBackground
      source={require('../assets/fondologin.jpg')}
      style={styles.background}
      blurRadius={2}
    >
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Ionicons name="paw" size={28} color="#FFD700" />
            </View>
            <View style={styles.titleContainer}>
              <Text style={styles.japaneseTitle}>招きカジノ</Text>
              <Text style={styles.englishTitle}>MANEKI CASINO</Text>
            </View>
          </View>
        </View>

        {/* Título de la pantalla */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>TRANSFERIR FONDOS</Text>
          <Text style={styles.screenSubtitle}>Comparte tu fortuna</Text>
        </View>

        {/* Saldo actual */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>TU FORTUNA ACTUAL</Text>
            <View style={styles.coinIcon}>
              <Ionicons name="diamond" size={24} color="#FFD700" />
            </View>
          </View>
          <Text style={styles.balanceAmount}>${formatCoins(manekiCoins)}</Text>
          <View style={styles.fortuneBar}>
            <View 
              style={[
                styles.fortuneProgress, 
                { width: `${Math.min((manekiCoins / 10000) * 100, 100)}%` }
              ]} 
            />
          </View>
        </View>

        {/* Formulario de transferencia */}
        <View style={styles.formCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.formTitle}>NUEVA TRANSFERENCIA</Text>
            <Text style={styles.formSubtitle}>Comparte buena fortuna</Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>DESTINATARIO</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="person" size={20} color="#FF6B6B" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="@usuario"
                placeholderTextColor="#A0A0A0"
                value={recipient}
                onChangeText={setRecipient}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>MONTO</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="cash" size={20} color="#FF6B6B" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="0.00"
                placeholderTextColor="#A0A0A0"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>MENSAJE (OPCIONAL)</Text>
            <TextInput
              style={[styles.input, styles.messageInput]}
              placeholder="Que esta transferencia te traiga buena fortuna..."
              placeholderTextColor="#A0A0A0"
              value={message}
              onChangeText={setMessage}
              multiline
            />
          </View>

          <TouchableOpacity style={styles.transferButton} onPress={handleTransfer}>
            <Text style={styles.transferButtonText}>TRANSFERIR FONDOS</Text>
            <Ionicons name="arrow-forward" size={20} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Contactos recientes */}
        <View style={styles.contactsCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.contactsTitle}>CONTACTOS RECIENTES</Text>
            <Text style={styles.contactsSubtitle}>Personas que atraen prosperidad</Text>
          </View>
          {recentContacts.map(contact => (
            <TouchableOpacity
              key={contact.id}
              style={styles.contactItem}
              onPress={() => setRecipient(contact.username)}
            >
              <View style={styles.contactAvatar}>
                <Text style={styles.contactAvatarText}>
                  {contact.name.charAt(0)}
                </Text>
                <View style={styles.onlineIndicator} />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactUsername}>{contact.username}</Text>
              </View>
              <View style={styles.luckIndicator}>
                <Ionicons name="shield-checkmark" size={16} color="#FFD700" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Información importante */}
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.infoTitle}>INFORMACIÓN IMPORTANTE</Text>
            <Text style={styles.infoSubtitle}>Términos y condiciones</Text>
          </View>
          <View style={styles.infoItems}>
            <View style={styles.infoItem}>
              <Ionicons name="flash" size={16} color="#FFD700" />
              <Text style={styles.infoText}>Transferencia instantánea</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="shield-checkmark" size={16} color="#FFD700" />
              <Text style={styles.infoText}>Protegido por Maneki</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="card" size={16} color="#FFD700" />
              <Text style={styles.infoText}>Mínimo $10 de transferencia</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="trending-up" size={16} color="#FFD700" />
              <Text style={styles.infoText}>Atrae más fortuna</Text>
            </View>
          </View>
        </View>

        {/* Estadísticas de transferencia */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="time" size={20} color="#FFD700" />
            <Text style={styles.statNumber}>Instantáneo</Text>
            <Text style={styles.statLabel}>PROCESAMIENTO</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="close-circle" size={20} color="#FFD700" />
            <Text style={styles.statNumber}>0%</Text>
            <Text style={styles.statLabel}>COMISIÓN</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="business" size={20} color="#FFD700" />
            <Text style={styles.statNumber}>$5,000</Text>
            <Text style={styles.statLabel}>LÍMITE DIARIO</Text>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 15, 0.95)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
    backgroundColor: '#8B0000',
    borderBottomWidth: 3,
    borderBottomColor: '#FFD700',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logo: {
    width: 45,
    height: 45,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  titleContainer: {
    flex: 1,
  },
  japaneseTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFD700",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  englishTitle: {
    fontSize: 12,
    color: "#FFF",
    fontWeight: "300",
    letterSpacing: 2,
    marginTop: 2,
  },
  screenHeader: {
    alignItems: 'center',
    paddingVertical: 25,
    paddingHorizontal: 20,
  },
  screenTitle: {
    color: '#FFD700',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  screenSubtitle: {
    color: '#FFF',
    fontSize: 14,
    opacity: 0.9,
    letterSpacing: 1,
  },
  balanceCard: {
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    padding: 25,
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 25,
    borderWidth: 2,
    borderColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  balanceLabel: {
    color: '#E8E8E8',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  coinIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceAmount: {
    color: '#FFD700',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(255, 215, 0, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  fortuneBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fortuneProgress: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 3,
  },
  formCard: {
    backgroundColor: 'rgba(40, 40, 40, 0.95)',
    padding: 25,
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  cardHeader: {
    marginBottom: 20,
  },
  formTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    letterSpacing: 1,
  },
  formSubtitle: {
    color: '#A0A0A0',
    fontSize: 14,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#E8E8E8',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    color: 'white',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  messageInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  transferButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD700',
    padding: 18,
    borderRadius: 12,
    marginTop: 10,
    gap: 10,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  transferButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  contactsCard: {
    backgroundColor: 'rgba(40, 40, 40, 0.95)',
    padding: 25,
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  contactsTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    letterSpacing: 1,
  },
  contactsSubtitle: {
    color: '#A0A0A0',
    fontSize: 14,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 107, 107, 0.1)',
  },
  contactAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#8B0000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    position: 'relative',
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  contactAvatarText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#2A2A2A',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  contactUsername: {
    color: '#A0A0A0',
    fontSize: 14,
  },
  luckIndicator: {
    padding: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: 10,
  },
  infoCard: {
    backgroundColor: 'rgba(40, 40, 40, 0.95)',
    padding: 25,
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  infoTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    letterSpacing: 1,
  },
  infoSubtitle: {
    color: '#A0A0A0',
    fontSize: 14,
  },
  infoItems: {
    marginTop: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 107, 107, 0.1)',
  },
  infoText: {
    color: 'white',
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  statNumber: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  statLabel: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F0F',
  },
  loadingText: {
    color: '#FFD700',
    marginTop: 10,
    fontSize: 16,
  },
});