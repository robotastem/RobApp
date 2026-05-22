// import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
// import React, { useState } from 'react'
// import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import Fontisto from 'react-native-vector-icons/Fontisto';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import Zocial from 'react-native-vector-icons/Zocial';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';

// const SignupScreen = () => {
//   const nav = useNavigation();

//   const handleGotoLog = ()=>{
//     nav.navigate('Login');
//   }
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [username, setUsername] = useState('');
//   return (
//     <View style={styles.container}>
//       {/* <Text>LoginScreen</Text> */}
//       <View style={styles.topImageContainer}>
//         <Image source={require('../assets/top_create_vector.png')} style={styles.topImage} />
//       </View>
//       <View style={styles.headerTextCont}>
//         <Text style={styles.headerText}>Create Account</Text>
//       </View>
//       <View style={styles.inputContainer}>
//         <FontAwesome name={'user'} size={24} color={'#9A9A9A'} />
//         <TextInput style={styles.inputText} placeholder='Username' onChangeText={(text) => setUsername(text)} />
//       </View>
//       <View style={styles.inputContainer}>
//         <Fontisto name={'locked'} size={24} color={'#9A9A9A'} />
//         <TextInput style={styles.inputText} placeholder='Password' secureTextEntry={true} onChangeText={(text) => setPassword(text)} />
//       </View>
//       <View style={styles.inputContainer}>
//         <Zocial name={'email'} size={24} color={'#9A9A9A'} />
//         <TextInput style={styles.inputText} placeholder='E-mail' onChangeText={(text) => setEmail(text)} />
//       </View>
//       <View style={styles.inputContainer}>
//         <AntDesign name={'phone'} size={24} color={'#9A9A9A'} />
//         <TextInput style={styles.inputText} placeholder='Phone' onChangeText={(text) => setPhone(text)} />
//       </View>
//       <View style={styles.submitBtnCont}>
//         <Text style={styles.submitBtnText}>Create</Text>
//         <LinearGradient colors={['#F97794', '#623AA2']} style={styles.linearGradient}>
//           <Text style={styles.btnText}>
//            <AntDesign name={'arrowright'} size={24} color={'#fff'} />
//           </Text>
//         </LinearGradient>
//       </View>
//       <TouchableOpacity onPress={handleGotoLog}>
//         <Text style={styles.signLinkText}> Already have an account? <Text style={{textDecorationLine:'underline'}}>Login.</Text> </Text>
//       </TouchableOpacity>
//       <View style={styles.iconsContainer}>
//         <Image style={{height:50,width:50}} source={require('../assets/facebook.png')}/>
//         <Image style={{height:50,width:50}} source={require('../assets/twitter.png')}/>
//         <Image style={{height:50,width:50}} source={require('../assets/google.png')}/>

//       </View>
//       <View style={{position:'absolute',bottom:0,left:0,zIndex:-6000}}>
//         <Image style={{height:250,width:160}} source={require('../assets/bottom_vector.png')}/>
//       </View>
//     </View>
//   )
// }

// export default SignupScreen

// const styles = StyleSheet.create({
//     container:{
//         backgroundColor:'#fff',
//         flex:1,
//         position:'relative',
//         width:'100%'
//     },
//     topImageContainer:{
//         // height: 200,
//         position:'relative',
//         top:0,
//         left:0
//     },
//     topImage:{
//         height:130,
//         // width:'100%'
//         width:210
//     },
//     headerTextCont:{
//         // borderWidth:1
//     },
//     headerText : {
//         fontWeight:'bold',
//         textAlign:'center',
//         fontSize: 30,
//         color: '#000',
//         marginVertical:25,
//     },
//     signText:{
//         // fontWeight:'bold',
//         textAlign:'center',
//         fontSize: 20,
//         color: '#000',
//         marginBottom:25,
//     },
//     forgotText:{
//       // fontWeight:'bold',
//       textAlign:'right',
//       fontSize: 16,
//       color: '#000',
//       marginBottom:25,
//       marginHorizontal:40,
//       textDecorationLine: 'underline',
//     },
//     inputContainer: {
//       backgroundColor:'#fff',
//       marginVertical:20,
//       flexDirection:'row',
//       alignItems:'center',
//       marginHorizontal:40,
//       // borderRadius:30,
//       borderTopLeftRadius: 0,
//       borderTopRightRadius: 30,
//       borderBottomLeftRadius: 0,
//       borderBottomRightRadius: 30,
//       elevation:10,
//       paddingHorizontal:15,
//       paddingVertical:3,
//       width:'80%'
//     },
//     inputText:{
//       color:'#000',
//       marginHorizontal:20,
//       // borderWidth:2,
//       width:'80%'
//     },
//     submitBtnCont:{
//       color:'#000',
//       // paddingHorizontal:15,
//       marginHorizontal:40,
//       marginVertical:20,
//       justifyContent:'flex-end',
//       display:'flex',
//       flexDirection:'row',
//     },
//     submitBtnText:{
//       color:'#000',
//       fontSize:25,
//       fontWeight:'700',
//     },
//     linearGradient:{
//       paddingHorizontal:15,
//       paddingVertical:5,
//       marginLeft:15,
//       borderRadius:20
//     },
//     signLinkText:{
//       fontWeight:'400',
//       textAlign:'center',
//       fontSize: 18,
//       color: '#262626',
//       marginHorizontal:40,
//       marginVertical:10,
//     },
//     iconsContainer:{
//       marginVertical:40,
//       display:'flex',
//       flexDirection:'row',
//       justifyContent:'center',
//       gap:5
//     }
// })


import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import React, { useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Zocial from 'react-native-vector-icons/Zocial';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const SignupScreen = () => {
  const nav = useNavigation();

  const handleGotoLog = () => {
    nav.navigate('Login');
  };

  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.topImageContainer}>
          <Image source={require('../assets/top_create_vector.png')} style={styles.topImage} />
        </View>
        <View style={styles.headerTextCont}>
          <Text style={styles.headerText}>Create Account</Text>
        </View>
        <View style={styles.inputContainer}>
          <FontAwesome name={'user'} size={24} color={'#9A9A9A'} />
          <TextInput
            style={styles.inputText}
            placeholder='Username'
            onChangeText={(text) => setUsername(text)}
          />
        </View>
        <View style={styles.inputContainer}>
          <Fontisto name={'locked'} size={24} color={'#9A9A9A'} />
          <TextInput
            style={styles.inputText}
            placeholder='Password'
            secureTextEntry={true}
            onChangeText={(text) => setPassword(text)}
          />
        </View>
        <View style={styles.inputContainer}>
          <Zocial name={'email'} size={24} color={'#9A9A9A'} />
          <TextInput
            style={styles.inputText}
            placeholder='E-mail'
            onChangeText={(text) => setEmail(text)}
          />
        </View>
        <View style={styles.inputContainer}>
          <AntDesign name={'phone'} size={24} color={'#9A9A9A'} />
          <TextInput
            style={styles.inputText}
            placeholder='Phone'
            onChangeText={(text) => setPhone(text)}
          />
        </View>
        <View style={styles.submitBtnCont}>
          <Text style={styles.submitBtnText}>Create</Text>
          <LinearGradient colors={['#F97794', '#623AA2']} style={styles.linearGradient}>
            <Text style={styles.btnText}>
              <AntDesign name={'arrowright'} size={24} color={'#fff'} />
            </Text>
          </LinearGradient>
        </View>
        <TouchableOpacity onPress={handleGotoLog}>
          <Text style={styles.signLinkText}>
            Already have an account? <Text style={{ textDecorationLine: 'underline' }}>Login.</Text>
          </Text>
        </TouchableOpacity>
        <View style={styles.iconsContainer}>
          <Image style={{ height: 50, width: 50 }} source={require('../assets/facebook.png')} />
          <Image style={{ height: 50, width: 50 }} source={require('../assets/twitter.png')} />
          <Image style={{ height: 50, width: 50 }} source={require('../assets/google.png')} />
        </View>
        <View style={styles.bottomImageContainer}>
          <Image style={{ height: 250, width: 160 }} source={require('../assets/bottom_vector.png')} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    position: 'relative',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  topImageContainer: {
    position: 'relative',
    margin:0,
    top: 0,
    left: 0,
  },
  topImage: {
    height: 140,
    width: 210,
  },
  headerTextCont: {},
  headerText: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 30,
    color: '#000',
    marginVertical: 25,
  },
  inputContainer: {
    backgroundColor: '#fff',
    marginVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 40,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 30,
    elevation: 10,
    paddingHorizontal: 15,
    paddingVertical: 3,
    width: '80%',
  },
  inputText: {
    color: '#000',
    marginHorizontal: 20,
    width: '80%',
  },
  submitBtnCont: {
    color: '#000',
    marginHorizontal: 40,
    marginVertical: 20,
    justifyContent: 'flex-end',
    display: 'flex',
    flexDirection: 'row',
  },
  submitBtnText: {
    color: '#000',
    fontSize: 25,
    fontWeight: '700',
  },
  linearGradient: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginLeft: 15,
    borderRadius: 20,
  },
  signLinkText: {
    fontWeight: '400',
    textAlign: 'center',
    fontSize: 18,
    color: '#262626',
    marginHorizontal: 40,
    marginVertical: 10,
  },
  iconsContainer: {
    marginVertical: 40,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  bottomImageContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    zIndex: -6000,
  },
});
