import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { C } from '../constants/colores';
import { NOMBRE_TIENDA } from '../data/productos';

const explore = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, gap: 14 }}>
      <Text style={styles.titulo}>{NOMBRE_TIENDA.toUpperCase()}</Text>
      <Text style={styles.texto}>
        Somos una tienda de ropa para toda la familia. Trabajamos con prendas cómodas, de buena calidad y a precios justos: camisetas, pantalones, chaquetas, vestidos y accesorios para todos los días.
      </Text>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Nuestra misión</Text>
        <Text style={styles.texto}>Vestirte con estilo y comodidad, con una atención cercana y rápida.</Text>
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Horario de atención</Text>
        <Text style={styles.texto}>Lunes a sábado: 10:00 a.m. - 9:00 p.m.</Text>
        <Text style={styles.texto}>Domingos y feriados: 11:00 a.m. - 7:00 p.m.</Text>
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Contáctanos</Text>
        <Text style={styles.texto}>Tienda: Av. Principal 123, Lima</Text>
        <Text style={styles.texto}>WhatsApp: 999 999 999</Text>
        <Text style={styles.texto}>Correo: contacto@modaurbana.pe</Text>
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Formas de pago y envío</Text>
        <Text style={styles.texto}>Efectivo, tarjeta, Yape y Plin.</Text>
        <Text style={styles.texto}>Envío gratis en compras desde S/ 150.</Text>
      </View>
    </ScrollView>
  )
}

export default explore

const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.fondo,
  },
  titulo: {
    fontSize: 26,
    fontFamily: SERIF,
    color: C.texto,
    letterSpacing: 3,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: C.marron,
  },
  texto: {
    fontSize: 15,
    color: C.texto,
    lineHeight: 24,
  },
  tarjeta: {
    backgroundColor: C.superficie,
    borderRadius: 4,
    padding: 16,
    gap: 4,
    borderWidth: 1,
    borderColor: C.borde,
  },
});
