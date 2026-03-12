import { Text, View } from 'react-native';
import CalculatorButton from '../components/CalculatorButton';
import { Colors } from '../constants/Colors';
import { useCalculator } from '../hooks/usecalculator';
import { globalStyles } from '../styles/global-styles';

export default function App() {
  const {
    number,
    formula,
    buildNumber,
    clean,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
    toggleSign,
  } = useCalculator();

  return (
    <View style={globalStyles.background}>
      <View style={globalStyles.calculatorContainer}>

        {/* Resultados */}
        <Text style={{ color: '#888', fontSize: 30, textAlign: 'right', marginBottom: 4 }}>{formula}</Text>
        <Text style={{ color: 'white', fontSize: 70, textAlign: 'right', marginBottom: 20 }}>{number}</Text>

        {/* Fila 1 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="C" color={Colors.lightGray} blackText onPress={clean} />
          <CalculatorButton label="+/-" color={Colors.lightGray} blackText onPress={toggleSign} />
          <CalculatorButton label="del" color={Colors.lightGray} blackText onPress={deleteLast} />
          <CalculatorButton label="÷" color={Colors.primary} onPress={divideOperation} />
        </View>

        {/* Fila 2 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="7" color={Colors.darkGray} onPress={() => buildNumber('7')} />
          <CalculatorButton label="8" color={Colors.darkGray} onPress={() => buildNumber('8')} />
          <CalculatorButton label="9" color={Colors.darkGray} onPress={() => buildNumber('9')} />
          <CalculatorButton label="×" color={Colors.primary} onPress={multiplyOperation} />
        </View>

        {/* Fila 3 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="4" color={Colors.darkGray} onPress={() => buildNumber('4')} />
          <CalculatorButton label="5" color={Colors.darkGray} onPress={() => buildNumber('5')} />
          <CalculatorButton label="6" color={Colors.darkGray} onPress={() => buildNumber('6')} />
          <CalculatorButton label="-" color={Colors.primary} onPress={subtractOperation} />
        </View>

        {/* Fila 4 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="1" color={Colors.darkGray} onPress={() => buildNumber('1')} />
          <CalculatorButton label="2" color={Colors.darkGray} onPress={() => buildNumber('2')} />
          <CalculatorButton label="3" color={Colors.darkGray} onPress={() => buildNumber('3')} />
          <CalculatorButton label="+" color={Colors.primary} onPress={addOperation} />
        </View>

        {/* Fila 5 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="0" color={Colors.darkGray} doubleSize onPress={() => buildNumber('0')} />
          <CalculatorButton label="." color={Colors.darkGray} onPress={() => buildNumber('.')} />
          <CalculatorButton label="=" color={Colors.primary} onPress={calculateResult} />
        </View>

      </View>
    </View>
  );
}