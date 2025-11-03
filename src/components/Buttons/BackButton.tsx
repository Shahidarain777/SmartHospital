import React from 'react';
import { TouchableOpacity, StyleSheet, Image, ViewStyle, I18nManager } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface RoundBackButtonProps {
  icon?: any; // PNG icon (require('../assets/icons/back.png'))
  backgroundColor?: string;
  size?: number;
  style?: ViewStyle;
  onPress?: () => void;
}

const BackButton: React.FC<RoundBackButtonProps> = ({
  icon = require('../../assets/icons/back.png'), // default back icon
  backgroundColor = '#5bd3d9ff',
  size = 20,
  style,
  onPress,
}) => {
  const navigation = useNavigation();

  const handlePress = () => {
    
    navigation.goBack();
  };

  return (
    <TouchableOpacity
      style={[styles.button, { transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }], backgroundColor, width: size * 2, height: size * 2, borderRadius: size }, style]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Image
        source={icon}
        style={{ width: size, height: size, tintColor: '#fff' }}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    borderWidth:4,
    borderColor:'white'
  },
});
