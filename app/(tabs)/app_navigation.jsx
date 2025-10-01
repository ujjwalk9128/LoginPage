import React from "react";
import { NavigationContainer } from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import page or  sscreen

import Index from './Index';
import Login from './Login';
import Forgot from './Forgot';

const Stack = createNativeStackNavigator();

const AppNavigation = () => {

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Index">
                <Stack.Screen name="Splash" component={Splash} />
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="Forgot" component={Forgot} />

            </Stack.Navigator>
        </NavigationContainer>

    )
}

export default AppNavigation;