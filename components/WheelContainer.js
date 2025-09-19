// components/WheelContainer.js
import React, { useRef } from "react";
import { View, Animated, StyleSheet } from "react-native";
import Wheel from "./wheel";
import Pointer from "./pointer";

const WheelContainer = ({
  names,
  wheelColors,
  isSpinning,
  onSpinStart,
  onSpinResult,
}) => {
  const spinValue = useRef(new Animated.Value(0)).current;
  const rotation = useRef(0);

  const getSliceAngle = () => (names.length > 0 ? 360 / names.length : 0);

  const spin = () => {
    if (!onSpinStart()) return;

    const randomSpins = Math.floor(Math.random() * 5) + 10; // 5-10 vòng
    const randomAngle = Math.floor(Math.random() * 360);
    const totalRotation = randomSpins * 360 + randomAngle;

    rotation.current += totalRotation;

    Animated.timing(spinValue, {
      toValue: rotation.current,
      duration: 10000,
      useNativeDriver: true,
    }).start(() => {
      // Tính toán kết quả - mũi tên ở vị trí 12h (góc 0°)
      const finalAngle = rotation.current % 360;
      const normalizedAngle = (360 - finalAngle) % 360; // Đảo ngược vì vòng quay theo chiều kim đồng hồ
      const sliceAngle = getSliceAngle();
      const winnerIndex =
        Math.floor(normalizedAngle / sliceAngle) % names.length;
      const winner = names[winnerIndex];

      onSpinResult(winner);
    });
  };

  // Auto spin when requested
  React.useEffect(() => {
    if (isSpinning && names.length >= 2) {
      spin();
    }
  }, [isSpinning]);

  return (
    <View style={styles.container}>
      <Wheel names={names} wheelColors={wheelColors} spinValue={spinValue} />
      <Pointer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    position: "relative",
  },
});

export default WheelContainer;
