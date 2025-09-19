// App.js - Main Component
import React, { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import Header from "./components/header";
import NameInput from "./components/nameInput";
import NamesList from "./components/namesList";
import WheelContainer from "./components/WheelContainer";
import Controls from "./components/controls";
import ResultModal from "./components/resultModel";
import ColorPickerModal from "./components/colorPickerModal";
import { COLORS } from "./constants/colors";

const App = () => {
  const [names, setNames] = useState([
    "Người chơi 1",
    "Người chơi 2",
    "Người chơi 3",
  ]);
  const [inputName, setInputName] = useState("");
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [wheelColors, setWheelColors] = useState(COLORS);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const addName = () => {
    if (inputName.trim() && !names.includes(inputName.trim())) {
      setNames([...names, inputName.trim()]);
      setInputName("");
    } else if (names.includes(inputName.trim())) {
      Alert.alert("Thông báo", "Tên này đã tồn tại!");
    }
  };

  const removeName = (nameToRemove) => {
    setNames(names.filter((name) => name !== nameToRemove));
  };

  const handleSpinStart = () => {
    if (names.length < 2) {
      Alert.alert("Thông báo", "Cần ít nhất 2 tên để quay!");
      return false;
    }
    setIsSpinning(true);
    setResult(null);
    return true;
  };

  const handleSpinResult = (winner) => {
    setResult(winner);
    setShowResult(true);
    setIsSpinning(false);
  };

  const handleKeepName = () => {
    setShowResult(false);
  };

  const handleRemoveName = () => {
    if (result) {
      removeName(result);
      setShowResult(false);
    }
  };

  const handleColorSelect = (colors) => {
    setWheelColors([...colors]);
    setShowColorPicker(false);
  };

  return (
    <View style={styles.container}>
      <Header />

      <NameInput
        inputName={inputName}
        setInputName={setInputName}
        addName={addName}
      />

      <NamesList
        names={names}
        wheelColors={wheelColors}
        removeName={removeName}
      />

      <WheelContainer
        names={names}
        wheelColors={wheelColors}
        isSpinning={isSpinning}
        onSpinStart={handleSpinStart}
        onSpinResult={handleSpinResult}
      />

      <Controls
        isSpinning={isSpinning}
        onSpin={handleSpinStart}
        onColorPicker={() => setShowColorPicker(true)}
      />

      <ResultModal
        visible={showResult}
        result={result}
        onKeep={handleKeepName}
        onRemove={handleRemoveName}
      />

      <ColorPickerModal
        visible={showColorPicker}
        colors={COLORS}
        onColorSelect={handleColorSelect}
        onClose={() => setShowColorPicker(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
    paddingTop: 50,
  },
});

export default App;
