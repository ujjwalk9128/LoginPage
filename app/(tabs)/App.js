// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import Index from "./Index";
// import Login from "./login";

// const stack = createNativeStackNavigator();


// export default function App() {
//     return (

//         <NavigationContainer>
//             <Stack.Navigator initialRouteName="Index" screenOptions={{ headerShown: false }}>
//                 <Stack.Screen name="Index" component={Index} />
//                 <Stack.Screen name="Login" component={Login} />
//             </Stack.Navigator>
//         </NavigationContainer>
//     );
// }

import React from 'react';
import AppNavigation from './app_navigation';


export default function App(){
    return <AppNavigation/>
}