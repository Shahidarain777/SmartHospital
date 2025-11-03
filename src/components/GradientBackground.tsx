import React, { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
  children: ReactNode;
}

export default function GradientBackground({ children }: Props) {
  return (
    <LinearGradient
    colors={['#0097A7', '#00BCD4', '#B2EBF2']} // your gradient colors
     start={{ x: 0, y: 0 }}   // top-left
  end={{ x: 1, y: 1 }}     // bottom-right   // right (horizontal gradient)
      style={styles.container}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
