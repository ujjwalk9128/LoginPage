import React, { useState } from 'react';
import { View, StyleSheet, Pressable, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CustomInput = ({value,onChangeText,style,placeholder,iconName,iconPress,showIconInitially = false,iconColor = '#333',secure=false
}) => {
  const [showIcon, setShowIcon] = useState(showIconInitially);

  const handleFocus = () => {
    setShowIcon(true);
  };

  const handleBlur = () => {
    if (!value) {
      setShowIcon(false);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#7E7E7E"
        onFocus={handleFocus}
        onBlur={handleBlur}
        secureTextEntry={secure}
      />


      {secure && showIcon && iconName && (
        <Pressable onPress={iconPress} style={styles.iconContainer}>
          <Icon name={iconName} size={20} color={iconColor} />
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  iconContainer: {
    paddingLeft: 10,
  }
});

export default CustomInput;
