// src/games/roulette/Roulette.js (actualizado con coins)
import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, G, Text as SvgText, Path } from "react-native-svg";

const SEGMENTS = [
  { num: 0, color: "green" },
  { num: 32, color: "red" }, { num: 15, color: "black" },
  { num: 19, color: "red" }, { num: 4, color: "black" },
  { num: 21, color: "red" }, { num: 2, color: "black" },
  { num: 25, color: "red" }, { num: 17, color: "black" },
  { num: 34, color: "red" }, { num: 6, color: "black" },
  { num: 27, color: "red" }, { num: 13, color: "black" },
  { num: 36, color: "red" }, { num: 11, color: "black" },
  { num: 30, color: "red" }, { num: 8, color: "black" },
  { num: 23, color: "red" }, { num: 10, color: "black" },
  { num: 5, color: "red" }, { num: 24, color: "black" },
  { num: 16, color: "red" }, { num: 33, color: "black" },
  { num: 1, color: "red" }, { num: 20, color: "black" },
  { num: 14, color: "red" }, { num: 31, color: "black" },
  { num: 9, color: "red" }, { num: 22, color: "black" },
  { num: 18, color: "red" }, { num: 29, color: "black" },
  { num: 7, color: "red" }, { num: 28, color: "black" },
  { num: 12, color: "red" }, { num: 35, color: "black" },
  { num: 3, color: "red" }, { num: 26, color: "black" },
];

export default function Roulette({ navigation }) {
  const [coins, setCoins] = useState(1000);
  const [bet, setBet] = useState(0);
  const [betType, setBetType] = useState('red'); // red, black, number
  const [selectedNumber, setSelectedNumber] = useState(null);
  
  const wheel = useRef(new Animated.Value(0)).current;
  const ball = useRef(new Animated.Value(0)).current;
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 140;
  const ballSize = 14;
  const textR = outerR - 24;
  const sliceRad = (2 * Math.PI) / SEGMENTS.length;
  const sliceDeg = 360 / SEGMENTS.length;

  const arcPath = (startAngle, endAngle) => {
    const sA = startAngle - Math.PI / 2;
    const eA = endAngle - Math.PI / 2;
    const x1 = cx + outerR * Math.cos(sA);
    const y1 = cy + outerR * Math.sin(sA);
    const x2 = cx + outerR * Math.cos(eA);
    const y2 = cy + outerR * Math.sin(eA);
    return `M ${cx} ${cy} L ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} Z`;
  };

  const placeBet = (amount, type, number = null) => {
    if (coins >= amount) {
      setBet(amount);
      setBetType(type);
      setSelectedNumber(number);
      setCoins(coins - amount);
    }
  };

  const spin = () => {
    if (spinning || bet === 0) return;
    setSpinning(true);

    const winningIndex = Math.floor(Math.random() * SEGMENTS.length);
    const wheelSpins = 5 + Math.random() * 3;
    const finalWheelDeg = wheelSpins * 360 + winningIndex * sliceDeg;
    const ballSpins = 7 + Math.random() * 3;
    const finalBallDeg = ballSpins * 360;

    Animated.parallel([
      Animated.timing(wheel, {
        toValue: finalWheelDeg,
        duration: 4600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(ball, {
        toValue: finalBallDeg,
        duration: 4600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      const winningSegment = SEGMENTS[winningIndex];
      setResult(winningSegment);
      
      // Calcular ganancias
      let winAmount = 0;
      if (betType === 'red' && winningSegment.color === 'red') {
        winAmount = bet * 2;
      } else if (betType === 'black' && winningSegment.color === 'black') {
        winAmount = bet * 2;
      } else if (betType === 'number' && selectedNumber === winningSegment.num) {
        winAmount = bet * 36;
      } else if (betType === 'green' && winningSegment.num === 0) {
        winAmount = bet * 36;
      }

      if (winAmount > 0) {
        setCoins(coins + winAmount);
      }

      wheel.setValue(finalWheelDeg % 360);
      ball.setValue(finalBallDeg % 360);
      setSpinning(false);
      setBet(0);
    });
  };

  const wheelRot = wheel.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });

  const ballRot = ball.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "-360deg"],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFD700" />
        </TouchableOpacity>
        <Text style={styles.coins}>💰 {coins} coins</Text>
      </View>

      <Text style={styles.title}>🎡 Ruleta Europea</Text>

      {/* Área de apuestas */}
      <View style={styles.betContainer}>
        <Text style={styles.betTitle}>Apuesta: {bet} coins</Text>
        <View style={styles.betButtons}>
          <TouchableOpacity 
            style={[styles.betOption, betType === 'red' && styles.selectedBet]}
            onPress={() => placeBet(10, 'red')}
          >
            <Text style={styles.betOptionText}>Rojo x2</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.betOption, betType === 'black' && styles.selectedBet]}
            onPress={() => placeBet(10, 'black')}
          >
            <Text style={styles.betOptionText}>Negro x2</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.betOption, betType === 'green' && styles.selectedBet]}
            onPress={() => placeBet(10, 'green')}
          >
            <Text style={styles.betOptionText}>0 x36</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Ruleta */}
      <View style={{ width: size, height: size }}>
        <View style={[StyleSheet.absoluteFill, styles.wheelBorder]} />
        <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ rotate: wheelRot }] }]}>
          <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <Circle cx={cx} cy={cy} r={outerR} fill="#2b2b2b" />
            <G>
              {SEGMENTS.map((seg, i) => (
                <Path
                  key={`slice-${i}`}
                  d={arcPath(i * sliceRad, (i + 1) * sliceRad)}
                  fill={seg.color}
                  stroke="#111"
                  strokeWidth={1}
                  opacity={seg.num === 0 ? 0.88 : 0.96}
                />
              ))}
            </G>
            <G>
              {SEGMENTS.map((seg, i) => {
                const ang = (i + 0.5) * sliceRad - Math.PI / 2;
                const tx = cx + textR * Math.cos(ang);
                const ty = cy + textR * Math.sin(ang);
                return (
                  <SvgText
                    key={`num-${i}`}
                    x={tx}
                    y={ty}
                    fontSize="14"
                    fontWeight="bold"
                    fill="#fff"
                    textAnchor="middle"
                    alignmentBaseline="middle"
                  >
                    {seg.num}
                  </SvgText>
                );
              })}
            </G>
            <Circle cx={cx} cy={cy} r={12} fill="#FFD700" />
          </Svg>
        </Animated.View>
        <Animated.View style={[styles.ball, { transform: [{ rotate: ballRot }, { translateY: -(outerR - 10) }] }]} />
        <View style={styles.pointer} />
      </View>

      <TouchableOpacity
        style={[styles.button, (spinning || bet === 0) && styles.disabledButton]}
        disabled={spinning || bet === 0}
        onPress={spin}
      >
        <Text style={styles.buttonText}>
          {spinning ? "Girando..." : "🎯 Girar Ruleta"}
        </Text>
      </TouchableOpacity>

      {result && (
        <Text style={styles.result}>
          Resultado: {result.num} ({result.color.toUpperCase()})
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    paddingTop: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  backButton: {
    padding: 10,
  },
  coins: {
    color: "#FFD700",
    fontSize: 20,
    fontWeight: "bold",
  },
  title: {
    color: "#FFD700",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  betContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  betTitle: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
  },
  betButtons: {
    flexDirection: 'row',
  },
  betOption: {
    backgroundColor: '#333',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  selectedBet: {
    backgroundColor: '#FFD700',
  },
  betOptionText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  wheelBorder: {
    width: 304,
    height: 304,
    left: 8,
    top: 8,
    borderRadius: 152,
    borderWidth: 6,
    borderColor: "#FFD700",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    paddingHorizontal: 34,
    borderRadius: 12,
  },
  disabledButton: {
    backgroundColor: "#777",
  },
  buttonText: {
    color: "#1a1a1a",
    fontWeight: "bold",
    fontSize: 18,
  },
  result: {
    color: "#FFD700",
    fontSize: 18,
    marginTop: 14,
    fontWeight: "bold",
  },
  ball: {
    position: "absolute",
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#fff",
    left: 153,
    top: 153,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    zIndex: 15,
  },
  pointer: {
    position: "absolute",
    top: 6,
    left: 150,
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 16,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#FFD700",
    zIndex: 20,
  },
});