import { View, ImageBackground, Image, Text, StyleSheet } from 'react-native';
import React from 'react';
import CustomButton from './CustomButton';
import { useNavigation } from 'expo-router';

const Index = () => {
  const navigation = useNavigation(); // ✅ now inside the component

  const handlePress = () => {
    navigation.navigate('Login'); // navigate to Login screen
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginContainer}>
        <ImageBackground
          source={require('./splashScreen.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          <Text style={styles.loginTitle}>Login</Text>

          {/* Logo + Tagline */}
          <View style={styles.logoContainer}>
            <Image
              source={{
                uri: 'https://cdn.prod.website-files.com/5c5cff545cf96a0c7443cc98/5c793cb71e4e85e35440cefa_full%20logo%20copy.png',
              }}
              style={styles.logoImage}
              resizeMode="contain"
            />

            <Text style={styles.logoText}>Hire Smarter, Faster...</Text>
            <Text style={styles.logoText1}>
              Connect with the right candidates, effortlessly
            </Text>
          </View>

          {/* Button Section */}
          <View style={styles.buttonSection}>
            <CustomButton
              title="LOGIN TO ACCOUNT"
              onPress={handlePress}
              style={{ backgroundColor: '#064D8F' }}
              textStyle={{ fontSize: 15 }}
            />
          </View>
        </ImageBackground>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 150,
  },
  loginContainer: {
    flex: 1,
    marginTop: 7,
    marginBottom: 10,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  loginTitle: {
    color: 'white',
    fontSize: 18,
    padding: 8,
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  logoImage: {
    width: 300,
    height: 90,
  },
  logoText: {
    paddingTop: 15,
    color: 'white',
    fontWeight: '900',
    fontSize: 20,
  },
  logoText1: {
    color: 'white',
    fontWeight: '400',
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: 10,
    marginTop: 4,
  },
  buttonSection: {
    marginHorizontal: 35,
    marginBottom: 40,
  },
});

export default Index;
