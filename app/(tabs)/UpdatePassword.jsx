import { View, ImageBackground, Image, CheckBox, Text, Button, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { TextInput } from 'react-native-gesture-handler';
import CustomButton from './CustomButton';
import CustomInput from './CustomInput';
//import CheckBox from '@react-native-community/checkbox'; // ✅ correct path


const Index = () => {


    const handlePress = () => {
        alert("Button Presssed !!");
    };


    // icon handle ssearch icon...

    const handleSearchIconPress = () => {
        console.log("show icon pressed");
    };

    // checkBox Component

    //const CheckBoxComponent = () => {
    const [isChecked, setChecked] = useState(false);
    //}

    // login data get aand apply the  usse staate

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    //const [isChecked,setIsChecked] =  useState(false);

    return (

        <>
            <View style={styles.container}>

                <View style={styles.loginContainer}>

                    <Text style={styles.loginTitle}>Update Password</Text>

                    {/* Logo  Container that show the  logo with one instruction */}
                    <View style={styles.container1}>

                        <Image
                            source={{ uri: 'https://cdn.prod.website-files.com/5c5cff545cf96a0c7443cc98/5c793cb71e4e85e35440cefa_full%20logo%20copy.png' }}
                            style={styles.logoImage}
                            resizeMode="contain"
                        />

                        <Text style={styles.logoText}>Hire Smarter,Faster...</Text>

                    </View>

                    <View style={styles.container2}>

                        {/*container for showing the welcom to the DMO section */}

                        <View style={styles.child}>

                            <Text style={styles.childText}> Forgot Your Password?</Text>
                            <Text style={styles.childText1}>Re-enter password to update.</Text>

                        </View>

                        {/* Now i design the input section using login and passsword */}

                        <View style={styles.inputContainer}>


                            {/* <CustomInput
                value={email}
                placeholder='Enter new password'
                onChangeText={setEmail}
                iconName="maginity"
                onIconPress={handleSearchIconPress}
                showIconInitially={true}
              /> */}

                            <CustomInput
                                value={email}
                                placeholder=' Enter new password'
                                onChangeText={setEmail}
                                iconName="eye"
                                onIconPress={handleSearchIconPress}
                                showIconInitially={true}
                                secure={true}
                            />



                            {/* <View style={styles.viewButton}> */}


                            <CustomInput
                                value={password}
                                placeholder=' Confirm new password'
                                onChangeText={setPassword}
                                iconName="eye"
                                onIconPress={handleSearchIconPress}
                                showIconInitially={true}
                                secure={true}
                            />

                            {/* <TouchableOpacity style={styles.buttonView} onPress={handlePress}>
                   <Text style={styles.buttonText}>show</Text>
                </TouchableOpacity> */}


                            {/* 
              </View> */}

                            <View style={styles.checkBox}>
                                <CheckBox
                                    value={isChecked}
                                    onValueChange={setChecked}
                                    tintColors={{ true: 'blue', false: 'gray' }}
                                />

                                <Text style={styles.checkedText}>Remember me</Text>

                            </View>

                        </View>




                        {/* Now Design the Login Button with forgot password wwith Reset */}

                        <View style={styles.ButtonSection}>

                            <CustomButton
                                title="SAVE & PROCEED"
                                onPress={handlePress}
                                style={{ backgroundColor: "#064D8F" }}
                                textStyle={{ fontSize: 15 }}


                            />

                            <View style={styles.forgotSection}>

                                <Text>Existing User? </Text>
                                <Text style={styles.reset}>LOGIN</Text>


                            </View>
                        </View>

                    </View>
                </View>
            </View>
        </>
    );
};


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#D6EBFF',
        marginLeft: 150,
        marginRight: 150


    },
    loginContainer: {
        flex: 1,
        //backgroundColor:'gray',
        marginTop: 7,
        marginBottom: 10,


    },
    loginTitle: {
        paddingBottom: 6,
        color: 'white',
        paddingLeft: 3

    },
    container1: {
        flex: 1,
        // backgroundColor: '#D6EBFF',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'

    },
    container2: {
        flex: 2,
        backgroundColor: 'white',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25


    },
    logoImage: {
        width: 200,
        height: 75,

    },
    logoText: {
        paddingTop: 15
    },
    child: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        marginLeft: 55,
        marginRight: 55,

        padding: 5

    },
    childText: {
        fontSize: 18,
        color: '#0E3961'
    },
    childText1: {
        fontSize: 13,
        paddingTop: 7,
        color: '#3A3A3A'
    },
    inputContainer: {

        padding: 0,
        marginLeft: 20,
        marginRight: 20,
        marginTop: 30,
        gap: 10
    },
    checkedText: {
        paddingLeft: 10

    },
    // viewButton:{
    //   flexDirection:'row',
    //   backgroundColor:'#F5F5F5',
    //   borderColor:'#ccc',
    //   borderRadius:8,


    // },
    // buttonView:{
    //   backgroundColor:'#F5F5F5',
    //   justifyContent:'center',
    //   borderColor:'#ccc',
    //   borderRadius:8,
    //   alignItems:'center',


    // },
    buttonText: {
        color: 'red',
        alignItems: 'center'
    },

    ButtonSection: {

        //padding:30,
        marginLeft: 20,
        marginRight: 20,
        marginTop: 50

    },
    button: {
        backgroundColor: 'blue',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center'
    },
    buttonText: {
        color: 'white',
        fontSize: 17

    },
    forgotSection: {
        flexDirection: 'row',
        marginTop: 10

    },
    reset: {
        color: '#4b0082'
    },
    checkBox: {
        flexDirection: 'row',
        marginTop: 9

    }



});


export default Index;