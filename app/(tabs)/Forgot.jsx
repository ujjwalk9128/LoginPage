import { View, ImageBackground, Image, checkbox, Text, Button, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { TextInput } from 'react-native-gesture-handler';
import CustomButton from './CustomButton';
//import CustomButton from './CustomButton';
import CustomInput from './CustomInput';
import CustomOtp from './CustomOtp';
import { Dimensions } from 'react-native';

const {width,height} = Dimensions.get("window")


const Forgot = () => {


    const handlePress = () => {
        alert("Button Presssd !!");
    };

    const handleSearchIconPress = () => {
        console.log("show icon pressed");
    };

    const {width,height}=Dimensions.get('window');

    // login data get aand apply the  usse staate

    const [email, setEmail] = useState('');
    // const [password,setPassword] = useState('');
    //const [isChecked,setIsChecked] =  useState(false);

    return (

        <>
            <View style={styles.container}>

                <View style={styles.loginContainer}>

                    <Text style={styles.loginTitle}>Forget Password</Text>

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
                            <Text style={styles.childText1}>Verify your email to reset your password</Text>

                        </View>

                        {/* Now i design the input section using login and passsword */}
                         

                         {/* <label htmlFor=""></label> */}
                         <View style={styles.labelContainer}>
                            <Text style={styles.labelText}>Enter email address</Text>
                         </View>

                         {/* otp input field */}
                         
                        <View style={styles.inputContainer}>
                            
                            <CustomInput
                                value={email}
                                placeholder='Enter email address'
                                onChangeText={setEmail}
                                onIconPress={handleSearchIconPress}
                                showIconInitiaally={false}
                            />


                            {/* send otp button */}



                            <CustomButton
                                title="SEND OTP"
                                onPress={handlePress}
                                style={{ backgroundColor: "#064D8F",padding:8,justifyContent:'center' }}
                                textStyle={{ fontSize: 12 }}
                            />
                        </View>

                        {/* verify otp section */}

                        <View style={styles.verifyTextContainer}>
                            <Text style={styles.verifyText}>verify OTP</Text>

                        </View>

                        {/* otp input field */}

                         <View style={styles.otpInputField}>

                            <CustomOtp
                              value={''}
                              placeholder="_"
                            />

                             <CustomOtp
                              value={''}
                              placeholder='_ '
                            />

                             <CustomOtp
                              value={''}
                              placeholder='_'
                            />

                             <CustomOtp
                              value={''}
                              placeholder='_ '
                            />
                             <CustomOtp
                              value={''}
                              placeholder='_ '
                            />

                          
                         </View>






                        {/* Now Design the Login Button with forgot password wwith Reset */}

                        <View style={styles.ButtonSection}>

                            <CustomButton
                                title="VERIFY OTP"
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
        // marginLeft: 150,
        // marginRight: 150
         paddingHorizontal: width * 0.05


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
        // backgroundColor: '#87CEEB',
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
        paddingTop: 15,
        color: '#0E3961'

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
        fontSize: 10,
        paddingTop: 7,
        color: '#3A3A3A'
    },
    labelContainer:{
        marginTop:25,
        marginLeft:22,
        marginBottom:4

    },
    labelText:{
        color:'#3A3A3A',
        fontWeight:500
    },
    verifyTextContainer:{
        marginTop:20,
        marginLeft:20,
        
    },
    verifyText:{
        color:'#3A3A3A'

    },
    inputContainer: {

        // padding: 0,
        // marginLeft: 20,
        // marginTop: 4,
           flexDirection: 'row',
           gap:5,
           justifyContent:'space-between',
           width:'90%',
           alignSelf:'center',
           alignItems:'center',
           marginTop:10

    },
    input: {
        width: '100%',
        height: 30,
        borderColor: 'gray',
        flexDirection: 'column',
        borderWidth: 1,
        borderRadius: 1,
        paddingHorizontal: 1,
        paddingVertical: 20,
        marginBottom: 10,
        backgroundColor: '#d3d3d3'


    },
    otpInputField:{
        
        flexDirection:'row',
        justifyContent:'space-between',
        marginHorizontal: width * 0.05,
        marginTop:10,

    },
    ButtonSection: {

        //padding:30,
        marginLeft: 20,
        marginRight: 20,
        marginTop: 20

    },
    forgotSection: {
        flexDirection: 'row',
        marginTop: 10

    },
    reset: {
        color: '#0E3961'
    },
    checkBox: {
        flexDirection: 'row',

    }



});


export default Forgot;