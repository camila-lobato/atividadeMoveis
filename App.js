import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard } from "react-native";

export default function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const somar = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResultado("Digite números válidos");
      return;
    }

    setResultado(n1 + n2);
  };

  const limpar = () => {
    setNum1("");
    setNum2("");
    setResultado(null);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
     
        <View style={styles.container}>
          <Text style={styles.titulo}>Calculadora de Soma</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite o primeiro número"
            keyboardType="numeric"
            value={num1}
            onChangeText={setNum1}
          />

          <TextInput
            style={styles.input}
            placeholder="Digite o segundo número"
            keyboardType="numeric"
            value={num2}
            onChangeText={setNum2}
          />

          <View style={styles.botoes}>
            <Button title="Somar" onPress={somar} />
            <Button title="Limpar" onPress={limpar} color="red" />
          </View>

          {resultado !== null && (
            <Text style={styles.resultado}>Resultado: {resultado}</Text>
          )}
        </View>
      
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
    textAlign: "center",
  },
  botoes: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "60%",
    marginTop: 10,
  },
  resultado: {
    fontSize: 20,
    marginTop: 20,
    fontWeight: "bold",
    color: "#333",
  },
});

