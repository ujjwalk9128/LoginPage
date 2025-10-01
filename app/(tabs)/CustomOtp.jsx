import React, { useState } from 'react';
import { View, StyleSheet, Button } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { Dimensions } from 'react-native';

const {width,height} = Dimensions.get('window');

const CustomOtp = ({ value, style,placeholder }) => {


    
    return (
        <View style={[styles.container,style]}>
            <TextInput
                style={styles.input}
                value={value}
                placeholder={placeholder}
                textAlign="center"
                maxLength={1}
            />

            

        </View>
    )
};

const styles=StyleSheet.create({
    container:{
        height:width * 0.1,
        width: width * 0.1,
        backgroundColor:'#F5F5F5',
        borderRadius:8,
        justifyContent:'center',
        alignItems:'center',
        marginHorizontal:2,
        marginTop:6,
        // textAlign:'center',
        // textAlignVertical:'center'
        
        
    },
    input:{
        fontSize:20,
        width:'100%',
        height:'100%',
        textAlign:'center',
        

    }

});
export default CustomOtp;
