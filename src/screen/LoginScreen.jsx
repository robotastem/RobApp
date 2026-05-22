import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AntDesign from 'react-native-vector-icons/AntDesign';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const nav = useNavigation();
  const handleGotoReg = ()=>{
    nav.navigate('Signup');
  }
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  return (
    <View style={styles.container}>
      {/* <Text>LoginScreen</Text> */}
      <View style={styles.topImageContainer}>
        <Image source={require('../assets/top_vector.png')} style={styles.topImage} />
      </View>
      <View style={styles.headerTextCont}>
        <Text style={styles.headerText}>Hello Welcome !</Text>
        
      </View>
      <View>
        <Text style={styles.signText}> Sign in to your account</Text>
      </View>
      <View style={styles.inputContainer}>
        <FontAwesome name={'user'} size={24} color={'#9A9A9A'} />
        <TextInput style={styles.inputText} placeholder='Username' onChangeText={(text) => setEmail(text)} />
      </View>
      <View style={styles.inputContainer}>
        <Fontisto name={'locked'} size={24} color={'#9A9A9A'} />
        <TextInput style={styles.inputText} placeholder='Password' secureTextEntry={true} onChangeText={(text) => setPassword(text)} />
      </View>
      <View>
        <Text style={styles.forgotText}> Forgot your password ?</Text>
      </View>
      <View style={styles.submitBtnCont}>
        <Text style={styles.submitBtnText}>Sign In</Text>
        <LinearGradient colors={['#F97794', '#623AA2']} style={styles.linearGradient}>
          <Text style={styles.btnText}>
           <AntDesign name={'arrowright'} size={24} color={'#fff'} />
          </Text>
        </LinearGradient>
      </View>
      <TouchableOpacity onPress={handleGotoReg}>
        <Text style={styles.signLinkText}> Don't have an account? <Text style={{textDecorationLine:'underline'}}>Create.</Text> </Text>
      </TouchableOpacity>
      <View style={{position:'absolute',bottom:0,left:0,zIndex:-6000}}>
        <Image style={{height:300,width:200}} source={require('../assets/bottom_vector.png')}/>
      </View>
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    container:{
        backgroundColor:'#f5f5f5',
        flex:1,
        position:'relative'
    },
    topImageContainer:{
        // height: 200,

    },
    topImage:{
        height:130,
        width:'100%'
    },
    headerTextCont:{
        // borderWidth:1
    },
    headerText : {
        fontWeight:'bold',
        textAlign:'center',
        fontSize: 40,
        color: '#000',
        marginVertical:25,
    },
    signText:{
        // fontWeight:'bold',
        textAlign:'center',
        fontSize: 20,
        color: '#000',
        marginBottom:25,
    },
    forgotText:{
      // fontWeight:'bold',
      textAlign:'right',
      fontSize: 16,
      color: '#000',
      marginBottom:25,
      marginHorizontal:40,
      textDecorationLine: 'underline',
    },
    inputContainer: {
      backgroundColor:'#fff',
      marginVertical:20,
      flexDirection:'row',
      alignItems:'center',
      marginHorizontal:40,
      // borderRadius:30,
      borderTopLeftRadius: 0,
      borderTopRightRadius: 30,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 30,
      elevation:10,
      paddingHorizontal:15,
      paddingVertical:3,
    },
    inputText:{
      color:'#000',
      marginHorizontal:20,
      // borderWidth:2,
      width:'80%'
    },
    submitBtnCont:{
      color:'#000',
      // paddingHorizontal:15,
      marginHorizontal:40,
      marginVertical:50,
      justifyContent:'flex-end',
      display:'flex',
      flexDirection:'row',
    },
    submitBtnText:{
      color:'#000',
      fontSize:25,
      fontWeight:'700',
    },
    linearGradient:{
      paddingHorizontal:15,
      paddingVertical:5,
      marginLeft:15,
      borderRadius:20
    },
    signLinkText:{
      fontWeight:'400',
      textAlign:'center',
      fontSize: 18,
      color: '#262626',
      marginHorizontal:40,
      marginVertical:40,
    },
})