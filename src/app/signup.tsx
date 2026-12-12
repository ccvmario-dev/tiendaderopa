import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { C } from '../constants/colores';
import { mensajeError } from '../firebase/errores';
import { auth, db } from '../firebase/firebase';

export default function signup() {
  const router=useRouter();
  const [nombres, setNombres] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail]=useState<string>("");
  const [password, setPassword]=useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignup = async () => {
    if (!nombres.trim() || !celular.trim() || !email.trim() || !password) {
      alert("Completa todos los campos..");
      return;
    }
    if (!email.includes("@")) {
      alert("Escribe un correo válido.");
      return;
    }
    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(cred.user, { displayName: nombres.trim() });
      await setDoc(doc(db, "usuarios", cred.user.uid), {
        nombres: nombres.trim(),
        celular: celular.trim(),
        email: email.trim(),
      });
      alert("Cuenta creada correctamente. Ya puedes comprar.");
      router.replace("/inicio");
    } catch (e) {
      alert(mensajeError(e));
    } finally {
      setLoading(false);
    }
  }

 return (
    <View style={styles.container}>
      <View style={styles.loginHeader}>
      <Text style={[styles.tituloMarca,{fontSize:22}]}>CREA TU CUENTA DE CLIENTE</Text>
      </View>  

      <View style={styles.loginContainer}>

        <View style={styles.emailContainer}>
      <Text style={styles.emailText}>Nombres:</Text>
        <TextInput
        placeholder='Coloca tus Nombres'
        style={styles.emailInput}
        keyboardType='default'
        onChangeText={setNombres}
        value = {nombres}
        >
        </TextInput>
      </View> 

      <View style={styles.emailContainer}>
      <Text style={styles.emailText}>Celular:</Text>
        <TextInput
        placeholder='Coloca tu Celular'
        style={styles.emailInput}
        keyboardType='phone-pad'
        onChangeText={setCelular}
        value = {celular}
        >
        </TextInput>
      </View> 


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

      <View style={styles.signupGroup}>
        <TouchableOpacity
        style={styles.loginButton}
        onPress={handleSignup}
        disabled={loading}
        >
            <Text style={styles.loginButtonText}>
               {loading ? "Creando Cuenta..." : "Crear Cuenta"}
            </Text>
        </TouchableOpacity>

      </View>

      <View style={styles.signupGroup}>
              <Text style={{color:C.suave,fontSize:14,marginRight:6}}>Ya tienes Cuenta?....</Text>
              <TouchableOpacity onPress={()=>router.replace("/login")}>
                  <Text style={styles.signup}>
                     INICIAR SESION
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
