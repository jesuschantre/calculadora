import { StyleSheet, Text } from 'react-native';
import { Colors } from '../constants/Colors';

interface Props {
  children: string | number;
  variant?: 'h1' | 'h2';
}

export default function ThemeText({ children, variant = 'h1' }: Props) {
  return (
    <Text style={variant === 'h1' ? styles.h1 : styles.h2}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  h1: {
    color: Colors.textPrimary,
    fontSize: 40,
    textAlign: 'right',
    marginBottom: 4,
  },
  h2: {
    color: '#888',
    fontSize: 28,
    textAlign: 'right',
    marginBottom: 20,
  },
});