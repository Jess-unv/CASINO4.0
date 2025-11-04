// src/screens/BuyCoinsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCoins } from '../context/CoinsContext'; // ✅ Usa tu contexto de monedas

export default function BuyCoinsScreen({ navigation }) {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { addCoins } = useCoins(); // 💰 Trae la función addCoins del contexto

  const coinPackages = [
    { 
      id: 1, 
      coins: 100, 
      price: 22.00,
      image: require('../assets/PAC1SINFONDO.png'),
      name: 'Paquete Básico'
    },
    { 
      id: 2, 
      coins: 310, 
      price: 69.00,
      image: require('../assets/PAC2SINFONDO.png'),
      name: 'Paquete Premium',
      popular: true
    },
    { 
      id: 3, 
      coins: 520, 
      price: 99.00,
      image: require('../assets/PAC3SINFONDO.png'),
      name: 'Paquete Deluxe'
    },
  ];

  const handleBuyCoins = (packageItem) => {
    Alert.alert(
      'Confirmar Compra',
      `¿Quieres comprar ${packageItem.coins} monedas por $${packageItem.price.toFixed(2)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Comprar', 
          onPress: async () => {
            try {
              setIsProcessing(true);
              await new Promise((resolve) => setTimeout(resolve, 1000)); // Simula espera
              
              addCoins(packageItem.coins, `Compra de ${packageItem.name}`);
              
              Alert.alert(
                '¡Compra Exitosa!',
                `Has adquirido ${packageItem.coins} monedas.`,
                [{ text: 'OK', onPress: () => navigation.goBack() }]
              );
            } catch (error) {
              Alert.alert('Error', 'No se pudo completar la compra.');
            } finally {
              setIsProcessing(false);
            }
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* PROMO */}
        <View style={styles.promoBanner}>
          <Ionicons name="flame" size={34} color="#FFD700" />
          <Text style={styles.promoTitle}>OFERTAS EXCLUSIVAS</Text>
          <Text style={styles.promoText}>
            Aumenta tu saldo Maneki y sigue apostando a la suerte 
          </Text>
        </View>

        {/* PAQUETES */}
        <Text style={styles.sectionTitle}>Elige tu Paquete</Text>

        {coinPackages.map((pkg) => (
          <TouchableOpacity
            key={pkg.id}
            style={[
              styles.packageCard,
              selectedPackage === pkg.id && styles.packageSelected,
              pkg.popular && styles.popularPackage
            ]}
            onPress={() => setSelectedPackage(pkg.id)}
            activeOpacity={0.8}
          >
            {pkg.popular && (
              <View style={styles.popularBadge}>
                <Ionicons name="star" size={14} color="#000" />
                <Text style={styles.popularText}>Más Popular</Text>
              </View>
            )}

            <View style={styles.cardContent}>
              <Image source={pkg.image} style={styles.image} resizeMode="contain" />
              <View style={styles.info}>
                <Text style={styles.coinAmount}>{pkg.coins} monedas</Text>
                <Text style={styles.price}>${pkg.price.toFixed(2)}</Text>
              </View>
            </View>

            <Text style={styles.packageName}>{pkg.name}</Text>
          </TouchableOpacity>
        ))}

        {/* INFO DEL PAQUETE SELECCIONADO */}
        {selectedPackage && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>
              {coinPackages.find(p => p.id === selectedPackage).name}
            </Text>
            <Text style={styles.summaryText}>
              {coinPackages.find(p => p.id === selectedPackage).coins} monedas por $
              {coinPackages.find(p => p.id === selectedPackage).price.toFixed(2)}
            </Text>
          </View>
        )}

        {/* BOTÓN DE COMPRA */}
        {selectedPackage && (
          <TouchableOpacity
            style={styles.buyButton}
            onPress={() => handleBuyCoins(coinPackages.find(p => p.id === selectedPackage))}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <ActivityIndicator color="#000" />
            ) : (
              <>
                <Text style={styles.buyButtonText}>COMPRAR AHORA</Text>
                <Text style={styles.buyButtonSubtext}>
                  ${coinPackages.find(p => p.id === selectedPackage).price.toFixed(2)} •{' '}
                  {coinPackages.find(p => p.id === selectedPackage).coins} monedas
                </Text>
              </>
            )}
          </TouchableOpacity>
        )}

        {/* SEGURIDAD */}
        <View style={styles.securityInfo}>
          <Ionicons name="shield-checkmark" size={18} color="#FFD700" />
          <Text style={styles.securityText}>
            Transacciones seguras • Entrega inmediata • Soporte 24/7
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

// 🎨 ESTILOS MEJORADOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B0B',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#8B0000',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#FFD700',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
  },
  promoBanner: {
    backgroundColor: '#24140E',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFD700',
    marginBottom: 25,
  },
  promoTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 6,
  },
  promoText: {
    color: '#FFFFFF',
    textAlign: 'center',
    opacity: 0.9,
  },
  sectionTitle: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  packageCard: {
    backgroundColor: '#3B1E12',
    borderRadius: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: '#8B0000',
    marginBottom: 16,
  },
  packageSelected: {
    borderColor: '#FFD700',
    transform: [{ scale: 1.02 }],
  },
  popularPackage: {
    borderColor: '#32CD32',
  },
  popularBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#32CD32',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  popularText: {
    color: '#000',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  coinAmount: {
    color: '#FFD700',
    fontSize: 24,
    fontWeight: 'bold',
  },
  price: {
    color: '#32CD32',
    fontSize: 20,
    fontWeight: 'bold',
  },
  packageName: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 8,
  },
  summaryCard: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: '#FFD700',
    marginBottom: 20,
  },
  summaryTitle: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 5,
  },
  summaryText: {
    color: '#FFF',
    textAlign: 'center',
  },
  buyButton: {
    backgroundColor: '#FFD700',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 25,
  },
  buyButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18,
  },
  buyButtonSubtext: {
    color: '#000',
    fontSize: 14,
    opacity: 0.8,
  },
  securityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(139,0,0,0.3)',
    padding: 12,
    borderRadius: 10,
  },
  securityText: {
    color: '#FFD700',
    fontSize: 12,
    marginLeft: 8,
    textAlign: 'center',
  },
});
