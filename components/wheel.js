// components/Wheel.js
import React from 'react';
import { Animated } from 'react-native';
import Svg, { G, Path, Text as SvgText, Circle } from 'react-native-svg';
import { WHEEL_SIZE, RADIUS } from '../constants/dimensions';

const Wheel = ({ names, wheelColors, spinValue }) => {
  const getSliceAngle = () => names.length > 0 ? 360 / names.length : 0;

  const createSlicePath = (startAngle, endAngle) => {
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;

    const x1 = RADIUS + RADIUS * Math.cos(startAngleRad);
    const y1 = RADIUS + RADIUS * Math.sin(startAngleRad);
    const x2 = RADIUS + RADIUS * Math.cos(endAngleRad);
    const y2 = RADIUS + RADIUS * Math.sin(endAngleRad);

    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

    return `M ${RADIUS} ${RADIUS} L ${x1} ${y1} A ${RADIUS} ${RADIUS} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  if (names.length === 0) return null;

  const sliceAngle = getSliceAngle();
  const slices = names.map((name, index) => {
    // Bắt đầu từ góc -90° để item đầu tiên nằm ở vị trí 12h
    const startAngle = index * sliceAngle - 90;
    const endAngle = (index + 1) * sliceAngle - 90;
    const path = createSlicePath(startAngle, endAngle);
    const color = wheelColors[index % wheelColors.length];

    // Tính toán vị trí text
    const textAngle = (startAngle + endAngle) / 2;
    const textRadius = RADIUS * 0.7;
    const textX = RADIUS + textRadius * Math.cos((textAngle * Math.PI) / 180);
    const textY = RADIUS + textRadius * Math.sin((textAngle * Math.PI) / 180);

    return (
      <G key={index}>
        <Path d={path} fill={color} stroke="#fff" strokeWidth="2" />
        <SvgText
          x={textX}
          y={textY}
          fontSize="12"
          fill="#fff"
          fontWeight="bold"
          textAnchor="middle"
          alignmentBaseline="middle"
          transform={`rotate(${
            textAngle > 90 && textAngle < 270 ? textAngle + 180 : textAngle
          }, ${textX}, ${textY})`}
        >
          {name.length > 8 ? name.substring(0, 8) + '...' : name}
        </SvgText>
      </G>
    );
  });

  return (
    <Animated.View
      style={{
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        transform: [
          {
            rotate: spinValue.interpolate({
              inputRange: [0, 360],
              outputRange: ['0deg', '360deg'],
            }),
          },
        ],
      }}
    >
      <Svg width={WHEEL_SIZE} height={WHEEL_SIZE}>
        <G>
          {slices}
          <Circle
            cx={RADIUS}
            cy={RADIUS}
            r="20"
            fill="#333"
            stroke="#fff"
            strokeWidth="3"
          />
        </G>
      </Svg>
    </Animated.View>
  );
};

export default Wheel;