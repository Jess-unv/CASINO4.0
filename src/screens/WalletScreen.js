import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SectionList, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCoins } from '../context/CoinsContext';

export default function WalletScreen({ navigation }) {
  const { manekiCoins, getTransactionHistory } = useCoins();
  const transactions = getTransactionHistory();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('es-ES'),
      time: date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const groupTransactionsByDate = () => {
    const grouped = {};
    transactions.forEach(transaction => {
      const { date } = formatDate(transaction.date);
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(transaction);
    });

    return Object.keys(grouped).map(date => ({
      title: date,
      data: grouped[date]
    }));
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'deposit':
        return { name: 'arrow-down-circle', color: '#32CD32' };
      case 'withdrawal':
        return { name: 'arrow-up-circle', color: '#FF6B6B' };
      default:
        return { name: 'help-circle', color: '#FFD700' };
    }
  };

  const getTransactionTitle = (description) => {
    const titles = {
      'Bono diario': 'Bono Diario',
      'Recarga rápida': 'Recarga Rápida',
      'Recarga manual': 'Recarga Manual',
      'Apuesta': 'Apuesta en Juego',
      'Ganancia': 'Ganancia en Juego'
    };
    return titles[description] || description;
  };

  const renderTransactionItem = ({ item }) => {
    const { time } = formatDate(item.date);
    const icon = getTransactionIcon(item.type);
    
    return (
      <View style={styles.transactionItem}>
        <View style={styles.transactionLeft}>
          <View style={[styles.transactionIcon, { backgroundColor: `${icon.color}20` }]}>
            <Ionicons name={icon.name} size={24} color={icon.color} />
          </View>
          <View style={styles.transactionInfo}>
            <Text style={styles.transactionTitle}>
              {getTransactionTitle(item.description)}
            </Text>
            <Text style={styles.transactionTime}>{time}</Text>
          </View>
        </View>
        <View style={styles.transactionRight}>
          <Text style={[
            styles.transactionAmount,
            { color: item.type === 'deposit' ? '#32CD32' : '#FF6B6B' }
          ]}>
            {item.type === 'deposit' ? '+' : '-'}{item.amount.toLocaleString()} MC
          </Text>
          <Text style={styles.transactionBalance}>
            Saldo: {item.balance.toLocaleString()} MC
          </Text>
        </View>
      </View>
    );
  };

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  const sections = groupTransactionsByDate();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mi Cartera</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Resumen de Saldo */}
        <View style={styles.balanceSummary}>
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>SALDO ACTUAL</Text>
            <Text style={styles.balanceAmount}>{manekiCoins.toLocaleString()} MC</Text>
            <View style={styles.balanceTrend}>
              <Ionicons name="trending-up" size={16} color="#32CD32" />
              <Text style={styles.balanceTrendText}>
                {transactions.length} transacciones realizadas
              </Text>
            </View>
          </View>
        </View>

        {/* Estadísticas Rápidas */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Ionicons name="arrow-down-circle" size={24} color="#32CD32" />
            <Text style={styles.statNumber}>
              {transactions.filter(t => t.type === 'deposit').length}
            </Text>
            <Text style={styles.statLabel}>Recargas</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="arrow-up-circle" size={24} color="#FF6B6B" />
            <Text style={styles.statNumber}>
              {transactions.filter(t => t.type === 'withdrawal').length}
            </Text>
            <Text style={styles.statLabel}>Apuestas</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="diamond" size={24} color="#FFD700" />
            <Text style={styles.statNumber}>
              {transactions.length}
            </Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>

        {/* Historial de Transacciones */}
        <View style={styles.historySection}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>HISTORIAL DE TRANSACCIONES</Text>
            <Text style={styles.transactionCount}>({transactions.length})</Text>
          </View>

          {transactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="wallet" size={60} color="#666" />
              <Text style={styles.emptyStateTitle}>No hay transacciones</Text>
              <Text style={styles.emptyStateText}>
                Tus recargas y apuestas aparecerán aquí
              </Text>
              <TouchableOpacity 
                style={styles.emptyStateButton}
                onPress={() => navigation.navigate('Transferir')}
              >
                <Text style={styles.emptyStateButtonText}>HACER MI PRIMERA RECARGA</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <SectionList
              sections={sections}
              keyExtractor={(item) => item.id}
              renderItem={renderTransactionItem}
              renderSectionHeader={renderSectionHeader}
              showsVerticalScrollIndicator={false}
              style={styles.transactionList}
              contentContainerStyle={styles.transactionListContent}
            />
          )}
        </View>
      </ScrollView>

      {/* Botón de Recarga Rápida */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.quickDepositButton}
          onPress={() => navigation.navigate('Transferir')}
        >
          <Ionicons name="add-circle" size={24} color="#000" />
          <Text style={styles.quickDepositText}>RECARGAR FICHAS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 2,
    borderBottomColor: '#FFD700',
  },
  headerTitle: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 5,
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
  },
  balanceSummary: {
    padding: 20,
  },
  balanceCard: {
    backgroundColor: '#1a1a1a',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFD700',
    elevation: 8,
  },
  balanceLabel: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
    fontWeight: '600',
  },
  balanceAmount: {
    color: '#FFD700',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  balanceTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  balanceTrendText: {
    color: '#32CD32',
    fontSize: 14,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  statLabel: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#FFD700',
    opacity: 0.3,
  },
  historySection: {
    flex: 1,
    marginBottom: 80,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
  },
  transactionCount: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    marginHorizontal: 20,
  },
  emptyStateTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyStateText: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
  },
  emptyStateButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
  },
  emptyStateButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  transactionList: {
    flex: 1,
  },
  transactionListContent: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FFD700',
  },
  sectionHeaderText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  transactionTime: {
    color: '#999',
    fontSize: 12,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  transactionBalance: {
    color: '#999',
    fontSize: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0F0F0F',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#FFD700',
  },
  quickDepositButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD700',
    padding: 18,
    borderRadius: 15,
    gap: 10,
    elevation: 4,
  },
  quickDepositText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});