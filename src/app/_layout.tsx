import { Drawer } from 'expo-router/drawer';
import { C } from '../constants/colores';

export default function Layout() {
  return (
    <Drawer
    screenOptions={{
      headerStyle:{
        backgroundColor:C.marronOscuro,
      },
      headerTintColor:C.fondo,
      headerTitleStyle:{
        fontWeight:'600',
        fontSize:15,
        letterSpacing:2,
      },
      drawerStyle:{
        backgroundColor:C.fondo,
      },
      drawerActiveTintColor:C.marron,
      drawerActiveBackgroundColor:C.arena,
      drawerInactiveTintColor:C.suave,
    }}
    >
      <Drawer.Screen
        name="index"
        options={{
          drawerItemStyle: {
            display: "none"
          },
        }}
      />
      <Drawer.Screen
        name="login"
        options={{
          drawerLabel: 'Ingresar',
          title: 'INGRESAR',
        }}
      />
      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: 'Tienda',
          title: 'TIENDA DE ROPA',
        }}
      />
      <Drawer.Screen
        name="explore"
        options={{
          drawerLabel: 'Nosotros',
          title: 'NOSOTROS',
        }}
      />
      <Drawer.Screen
        name="crud"
        options={{
          drawerLabel: 'Productos',
          title: 'ADMINISTRAR PRODUCTOS',
        }}
      />
      <Drawer.Screen
        name="signup"
        options={{
          drawerLabel: 'Registro',
          title: 'REGISTRO',
          drawerItemStyle: {
            display: "none"
          },
        }}
      />
    </Drawer>
  );
}
