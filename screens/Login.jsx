import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function LoginScreen({ onNavigate }) {
  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#1E1E2E" />
      <View
        style={{
          height: 220,
          width: "100%",
          backgroundColor: "#1E1E2E",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={styles.Headers}>Log In</Text>
        <Text style={{color:'white'}}>
          Please sign in to your existing account
        </Text>
      </View>

      <View style={{padding:12, gap:24, marginTop:10,}}>
        <View>
      <Text>Email</Text>
      <TextInput
        style={[styles.SearchTextInput, { padding: 16 }]}
        placeholder="example@gmail.com"
      />
      </View>
      <View>
      <Text>Password</Text>
      <TextInput
        style={[styles.SearchTextInput, { padding: 16 }]}
        placeholder="* * * * * * * * * * "
        secureTextEntry={true}
      />
      </View>

      <View style={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <MaterialCommunityIcons name="checkbox-blank-outline" size={24} color="#E3EBF2" />
            <Text style={{color:'#646982'}}>Remember Me</Text>
        </View>
        <Text style={{color:'#FF7622'}}>Forgot Password?</Text>
      </View>
      <TouchableOpacity onPress={() => onNavigate()} style={{backgroundColor:'#FF7622', borderRadius:10, padding:16}}>
        <Text style={{color:'white', textAlign:'center', fontSize:16, fontWeight:'bold'}}>LOGIN</Text>
      </TouchableOpacity>
      <View style={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center',gap:2}}>
        <Text style={{color:'#646982', textAlign:'center'}}>Don’t have an account?</Text>
        <Text style={{color:'#FF7622', textAlign:'center'}}>Sign Up</Text>
      </View>
      <Text style={{textAlign:'center',color:'#646982'}}>OR</Text>
      <View style={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center',gap:12,}}>
        <View style={{backgroundColor:'#1877F2',borderRadius:50, padding:16,width:55}}>
            <FontAwesome6 name="facebook-f" size={24} color="white" style={{textAlign:'center'}} />
        </View>
         <View style={{backgroundColor:'#169CE8', borderRadius:50, padding:16,}}>
            <Entypo name="twitter" size={24} color="white" />
        </View>
         <View style={{backgroundColor:'black', borderRadius:50, padding:16}}>
            <AntDesign name="apple" size={24} color="white" />
        </View>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    display: "flex",
    flexDirection: "column",
    backgroundColor:"white"
  },
  Headers: {
    color: "white",
    fontWeight:'600',
    fontSize: 28,
  },
  SearchTextInput: {
    backgroundColor: "#F6F6F6",
    padding: 18,
    marginTop: 12,
    borderRadius: 8,
  },
});
