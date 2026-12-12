import { router } from 'expo-router';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { C } from '../constants/colores';
import { NOMBRE_TIENDA } from '../data/productos';
import { mensajeError } from '../firebase/errores';
import { auth } from '../firebase/firebase';

export default function login() {
    const [email, setEmail]=useState<string>("");
    const [password, setPassword]=useState<string>("");
    const [loading, setLoading]=useState<boolean>(false);

    const handleSignin = async () =>{
        if (!email.trim() || !email.includes("@")) {
          alert("Escribe un correo válido.");
          return;
        }
        if (password.length < 6) {
          alert("La contraseña debe tener al menos 6 caracteres.");
          return;
        }
        setLoading(true);
        try {
          await signInWithEmailAndPassword(auth, email.trim(), password);
          setPassword("");
          router.replace("/inicio");
        } catch (e) {
          alert(mensajeError(e));
        } finally {
          setLoading(false);
        }
    };

    const handleOlvide = async () =>{
        if (!email.trim() || !email.includes("@")) {
          alert("Escribe tu correo arriba y vuelve a tocar esta opción.");
          return;
        }
        try {
          await sendPasswordResetEmail(auth, email.trim());
          alert("Te enviamos un correo para restablecer tu contraseña.");
        } catch (e) {
          alert(mensajeError(e));
        }
    };

 return (
    <View style={styles.container}>
      <View style={styles.loginHeader}>
      <Text style={[styles.tituloMarca,{fontSize:28}]}>{NOMBRE_TIENDA.toUpperCase()}</Text>
      <Text style={{fontSize:15,textAlign:'center',color:C.suave,marginTop:6}}>Ingresa para comprar tu ropa favorita</Text>
      </View>  

      <View style={styles.loginContainer}>
        <View style={styles.emailContainer}>
      <Text style={styles.emailText}>Email:</Text>
        <TextInput
        placeholder='Coloca tu Correo Electronico'
        style={styles.emailInput}
        keyboardType='email-address'
        autoCapitalize='none'
        onChangeText={(text)=>setEmail(text)}
        value = {email}
        >
        </TextInput>
      </View> 
        <View style={styles.passwordContainer}>
      <Text style={styles.passwordText}>Contraseña:</Text>
        <TextInput
        placeholder='Coloca tu Contraseña'
        style={styles.passwordInput}
        secureTextEntry={true} 
        onChangeText={(text)=>setPassword(text)}
        value = {password}
        >
        </TextInput>
      </View> 
      <View style={styles.olvidarContainer}>
        <TouchableOpacity onPress={handleOlvide}>
            <Text style={styles.olvidar}>Olvidaste tu Contraseña</Text>
        </TouchableOpacity>

      </View>
      <View style={styles.loginButton}>
        <TouchableOpacity onPress={handleSignin} disabled={loading}>
            <Text style={styles.loginButtonText}>
               {loading ? "Ingresando..." : "Ingresar"}
            </Text>
        </TouchableOpacity>

      </View>

       <View style={styles.signupGroup}>
        <TouchableOpacity onPress={()=>router.push("/signup")}>
            <Text style={styles.signup}>
               CREAR CUENTA
            </Text>
        </TouchableOpacity>

      </View>

      </View>  
    </View>
  )
}

const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        backgroundColor:C.fondo,
        alignItems:"center",
        paddingHorizontal:25,
    },
    loginHeader:{
        marginBottom:25,
        alignItems:"center",
    },
    loginContainer:{
        width:"100%",
        maxWidth:420,
        backgroundColor:C.superficie,
        padding:25,
        borderRadius:4,
        borderWidth:1,
        borderColor:C.borde,
    },
    emailContainer:{
        marginBottom:20,
    },
    emailInput:{
        width:'100%',
        minHeight:50,
        backgroundColor:C.fondo,
        borderRadius:4,
        borderWidth:1,
        borderColor:C.borde,
        paddingHorizontal:15,
        color:C.texto,
    },
    passwordContainer:{

    },
    passwordInput:{
        marginTop:10,
        width:'100%',
        minHeight:50,
        backgroundColor:C.fondo,
        borderRadius:4,
        borderWidth:1,
        borderColor:C.borde,
        paddingHorizontal:15,
        color:C.texto,
    },
    emailText:{
      fontSize:14,
      fontWeight:600,
      color:C.texto,
      marginBottom:10,
    },
    passwordText:{
      fontSize:14,
      fontWeight:600,
      color:C.texto,
      marginBottom:10,
    },
    loginButton:{
      marginTop:20,
      width:"100%",
      height:50,
      backgroundColor:C.marron,
      borderRadius:4,
      justifyContent: "center",
      alignItems:"center",
    },
    loginButtonText:{
      color:"white",
      fontWeight:"600",
      fontSize:16,
      letterSpacing:1,
    },
    olvidarContainer:{
      marginTop:20,
      alignItems:"flex-end",
    },
    olvidar:{
      color:C.suave,
      fontSize:14,
    },
    signupGroup:{
      flexDirection:'row',
      marginTop:10,
      justifyContent: "center",
      alignItems:"center",
    },
    signup:{
      color:C.marron,
      fontWeight:"600",
      fontSize:14,
      letterSpacing:1,
    },
    tituloMarca:{
      fontFamily:SERIF,
      color:C.texto,
      letterSpacing:3,
    },
})
