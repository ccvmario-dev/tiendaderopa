import { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { C } from '../constants/colores';
import {
  CATEGORIAS,
  actualizarProducto,
  buscarProducto,
  crearProducto,
  eliminarProducto,
  useProductos,
  type Categoria,
  type Producto,
} from "../data/productos";

export default function Crud(){
  const productos = useProductos();
  const [codigo, setCodigo]=useState<string>("");
  const [nombre, setNombre]=useState<string>("");
  const [categoria, setCategoria]=useState<Categoria>("Camisetas");
  const [talla, setTalla]=useState<string>("");
  const [precio, setPrecio]=useState<string>("");
  const [stock, setStock]=useState<string>("");
  const [userInfo, setUserInfo]=useState<Producto | null>(null);

  const limpiar=()=>{
    setCodigo("");
    setNombre("");
    setCategoria("Camisetas");
    setTalla("");
    setPrecio("");
    setStock("");
  };

  const leerFormulario=():Producto | null=>{
    const id=codigo.trim().toUpperCase();
    const precioNum=Number(precio.replace(",", "."));
    const stockNum=Number(stock);
    if(!id || !nombre.trim() || !talla.trim() || !precio.trim() || !stock.trim()){
      alert("Completa código, nombre, talla, precio y stock");
      return null;
    }
    if(!(precioNum>0)){
      alert("El precio debe ser mayor a 0");
      return null;
    }
    if(!Number.isInteger(stockNum) || stockNum<0){
      alert("El stock debe ser un número entero");
      return null;
    }
    return {
      codigo:id,
      nombre:nombre.trim(),
      categoria,
      talla:talla.trim(),
      precio:precioNum,
      stock:stockNum,
    };
  };

  const llenar=(p:Producto)=>{
    setCodigo(p.codigo);
    setNombre(p.nombre);
    setCategoria(p.categoria);
    setTalla(p.talla);
    setPrecio(String(p.precio));
    setStock(String(p.stock));
    setUserInfo(p);
  };

  const Create=()=>{
    const p=leerFormulario();
    if(!p) return;
    if(buscarProducto(p.codigo)){
      alert("Ya existe un producto con ese código");
      return;
    }
    crearProducto(p);
    setUserInfo(p);
    limpiar();
    alert("Producto creado");
  };

  const Read=()=>{
    const p=buscarProducto(codigo.trim().toUpperCase());
    if(!p){
      alert("Producto no encontrado");
      setUserInfo(null);
      return;
    }
    llenar(p);
  };

  const Update=()=>{
    const p=leerFormulario();
    if(!p) return;
    if(!buscarProducto(p.codigo)){
      alert("No se pudo actualizar, verifica el código");
      return;
    }
    actualizarProducto(p);
    setUserInfo(p);
    alert("Producto actualizado");
  };

  const Delete=()=>{
    const id=codigo.trim().toUpperCase();
    if(!buscarProducto(id)){
      alert("No se encontró el producto a eliminar");
      return;
    }
    eliminarProducto(id);
    setUserInfo(null);
    limpiar();
    alert("Producto eliminado");
  };

  return (
    <ScrollView style={{backgroundColor:C.fondo}}>
    <View style={styles.container}>
      <Text style={styles.titulo}>ADMINISTRAR PRODUCTOS</Text>
    <View style={styles.inputContainer}>
        <TextInput
        placeholder='Código (ej. C001)'
        maxLength={6}
        autoCapitalize='characters'
        style={styles.input}
         onChangeText={(text)=>setCodigo(text)}
         value = {codigo}
        >
        </TextInput>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
        placeholder='Nombre de la prenda'
        style={styles.input}
          onChangeText={(text)=>setNombre(text)}
          value = {nombre}
        >
        </TextInput>
      </View>
      <View style={styles.categorias}>
        {CATEGORIAS.map((c)=>(
          <TouchableOpacity
          key={c}
          onPress={()=>setCategoria(c)}
          style={[styles.chip, categoria===c && styles.chipActivo]}
          >
            <Text style={{color: categoria===c ? 'white' : C.marron, fontWeight:'600'}}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>
       <View style={styles.inputContainer}>
        <TextInput
        placeholder='Tallas (ej. S, M, L)'
        style={styles.input}
        onChangeText={(text)=>setTalla(text)}
        value = {talla}
        >
        </TextInput>
      </View>
        <View style={styles.inputContainer}>
        <TextInput
        placeholder='Precio en soles (ej. 49.90)'
        style={styles.input}
        keyboardType='decimal-pad'
        onChangeText={(text)=>setPrecio(text)}
        value={precio}
        >
        </TextInput>
      </View>
        <View style={styles.inputContainer}>
        <TextInput
        placeholder='Stock disponible'
        style={styles.input}
        keyboardType='number-pad'
        onChangeText={(text)=>setStock(text)}
        value={stock}
        >
        </TextInput>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={Create}>
            <Text style={styles.buttonText}>CREATE</Text>
        </TouchableOpacity>
         <TouchableOpacity style={styles.button} onPress={Read}>
            <Text style={styles.buttonText}>READ</Text>
        </TouchableOpacity>
         <TouchableOpacity style={styles.button} onPress={Update}>
            <Text style={styles.buttonText}>UPDATE</Text>
        </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={Delete}>
            <Text style={styles.buttonText}>DELETE</Text>
        </TouchableOpacity>
      </View>
      {userInfo ? (
        <View style={styles.datosContainer}>
          <Text style={{color:C.texto, fontSize:20, fontWeight:'600'}}>{userInfo.codigo} · {userInfo.nombre}</Text>
          <Text style={{color:C.suave, fontSize:15}}>{userInfo.categoria} · Tallas: {userInfo.talla}</Text>
          <Text style={{color:C.suave, fontSize:15}}>S/ {userInfo.precio.toFixed(2)} · Stock: {userInfo.stock}</Text>
        </View>
      ) : null}

      <Text style={[styles.titulo, {fontSize:20, marginTop:20}]}>INVENTARIO ({productos.length})</Text>
      {productos.map((p)=>(
        <TouchableOpacity key={p.codigo} style={styles.fila} onPress={()=>llenar(p)}>
          <View style={{flex:1}}>
            <Text style={{fontWeight:'600', color:C.texto}}>{p.codigo} · {p.nombre}</Text>
            <Text style={{color:C.suave}}>{p.categoria} · {p.talla}</Text>
          </View>
          <View style={{alignItems:'flex-end'}}>
            <Text style={{fontWeight:'600', color:C.marron}}>S/ {p.precio.toFixed(2)}</Text>
            <Text style={{color: p.stock>0 ? C.ok : C.error}}>{p.stock>0 ? `Stock: ${p.stock}` : 'Agotado'}</Text>
          </View>
        </TouchableOpacity>
      ))}

    </View>
    </ScrollView>
  )
}


const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:C.fondo,
    padding:16,
  },
  titulo:{
    textAlign:'center',
    fontSize:24,
    fontFamily:SERIF,
    letterSpacing:2,
    color:C.texto,
  },
  inputContainer:{
    marginTop:16,
  },
  input:{
    backgroundColor:C.superficie,
    borderRadius:4,
    borderWidth:1,
    borderColor:C.borde,
    paddingHorizontal:16,
    paddingVertical:16,
    color:C.texto,
  },
  categorias:{
    flexDirection:'row',
    flexWrap:'wrap',
    gap:8,
    marginTop:16,
  },
  chip:{
    borderWidth:1,
    borderColor:C.marron,
    borderRadius:2,
    paddingHorizontal:14,
    paddingVertical:8,
  },
  chipActivo:{
    backgroundColor:C.marron,
  },
  buttonContainer:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginVertical:24,
    gap:8,
  },
  button:{
    flex:1,
    alignItems:'center',
    backgroundColor:C.marron,
    paddingVertical:16,
    borderRadius:2,
  },
  buttonText:{
    color:'white',
    fontWeight:'600',
    fontSize:12,
    letterSpacing:1,
  },
  datosContainer:{
    gap:4,
    backgroundColor:C.arena,
    borderRadius:4,
    padding:14,
  },
  fila:{
    flexDirection:'row',
    alignItems:'center',
    backgroundColor:C.superficie,
    borderWidth:1,
    borderColor:C.borde,
    borderRadius:4,
    padding:12,
    marginTop:10,
  },
});
