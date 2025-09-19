// components/Pointer.js
import React from "react";
import { View, StyleSheet } from "react-native";

const Pointer = () => {
  return <View style={styles.pointer} />;
};

const styles = StyleSheet.create({
  pointer: {
    position: "absolute",
    top: 50,
    left: "50%",
    marginLeft: -15,
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderTopWidth: 30,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#FF6B6B",
    zIndex: 10,
  },
});

export default Pointer;
