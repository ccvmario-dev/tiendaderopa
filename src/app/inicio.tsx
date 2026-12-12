import { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { C } from '../constants/colores';
import {
  CATEGORIAS,
  EMOJIS,
  NOMBRE_TIENDA,
  listaTallas,
  useProductos,
  type Categoria,
  type Producto,
} from '../data/productos';

type LineaCarrito = {
  codigo: string;
  nombre: string;
  talla: string;
  precio: number;
  cantidad: number;
  stock: number;
};

const banners = [
  { titulo: 'NUEVA COLECCIÓN', texto: 'Camisetas y polos de temporada', fondo: '#3E2A1E' },
  { titulo: 'OFERTAS DE FIN DE AÑO', texto: 'Hasta 30% en jeans y casacas', fondo: '#6F4E37' },
  { titulo: 'ENVÍO GRATIS', texto: 'En compras desde S/ 150', fondo: '#8A6A4F' },
];

const moneda = (n: number) => `S/ ${n.toFixed(2)}`;

const index = () => {
  const {width}=useWindowDimensions();
  const productos = useProductos();
  const [categoria, setCategoria] = useState<Categoria | 'Todos'>('Todos');
  const [tallas, setTallas] = useState<Record<string, string>>({});
  const [carrito, setCarrito] = useState<LineaCarrito[]>([]);

  const visibles = productos.filter((p) => categoria === 'Todos' || p.categoria === categoria);
  const total = carrito.reduce((suma, l) => suma + l.precio * l.cantidad, 0);
  const cantidadTotal = carrito.reduce((suma, l) => suma + l.cantidad, 0);

  const tallaElegida = (p: Producto) => tallas[p.codigo] ?? listaTallas(p)[0];

  const agregar = (p: Producto) => {
    const talla = tallaElegida(p);
    const existente = carrito.find((l) => l.codigo === p.codigo && l.talla === talla);
    if ((existente?.cantidad ?? 0) >= p.stock) {
      alert('No hay más unidades disponibles de esta prenda.');
      return;
    }
    if (existente) {
      setCarrito(carrito.map((l) => (l === existente ? { ...l, cantidad: l.cantidad + 1 } : l)));
    } else {
      setCarrito([
        ...carrito,
        { codigo: p.codigo, nombre: p.nombre, talla, precio: p.precio, cantidad: 1, stock: p.stock },
      ]);
    }
  };

  const mover = (linea: LineaCarrito, cambio: number) => {
    const nueva = linea.cantidad + cambio;
    if (nueva > linea.stock) {
      alert('No hay más unidades disponibles de esta prenda.');
      return;
    }
    if (nueva < 1) {
      setCarrito(carrito.filter((l) => l !== linea));
      return;
    }
    setCarrito(carrito.map((l) => (l === linea ? { ...l, cantidad: nueva } : l)));
  };

  const finalizar = () => {
    if (!carrito.length) {
      alert('Tu carrito está vacío.');
      return;
    }
    alert(`¡Gracias por tu compra en ${NOMBRE_TIENDA}! Total pagado: ${moneda(total)}`);
    setCarrito([]);
  };

  return (
    <ScrollView style={styles.container}>
      <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={{flexGrow:0}}
      >
        {banners.map((b) => (
          <View key={b.titulo} style={[styles.banner, { width: width, backgroundColor: b.fondo }]}>
            <Text style={styles.bannerTitulo}>{b.titulo}</Text>
            <Text style={styles.bannerTexto}>{b.texto}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.contenido}>
        <Text style={styles.titulo}>CATÁLOGO</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{flexGrow:0}}>
          {(['Todos', ...CATEGORIAS] as const).map((c) => (
            <TouchableOpacity
              key={c}
              onPress={() => setCategoria(c)}
              style={[styles.chip, categoria === c && styles.chipActivo]}
            >
              <Text style={[styles.chipTexto, categoria === c && { color: 'white' }]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {!visibles.length ? <Text style={styles.vacio}>No hay prendas en esta categoría.</Text> : null}

        <View style={styles.grilla}>
          {visibles.map((p) => (
            <View key={p.codigo} style={styles.tarjeta}>
              <View style={styles.foto}>
                <Text style={{ fontSize: 56 }}>{EMOJIS[p.categoria]}</Text>
              </View>
              <Text style={styles.nombre} numberOfLines={2}>{p.nombre}</Text>
              <Text style={styles.precio}>{moneda(p.precio)}</Text>
              <View style={styles.tallas}>
                {listaTallas(p).map((t) => (
                  <TouchableOpacity
                    key={t}
                    onPress={() => setTallas({ ...tallas, [p.codigo]: t })}
                    style={[styles.talla, tallaElegida(p) === t && styles.tallaActiva]}
                  >
                    <Text style={[styles.tallaTexto, tallaElegida(p) === t && { color: 'white' }]}>{t}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={{ color: p.stock > 0 ? C.ok : C.error, fontSize: 12 }}>
                {p.stock > 0 ? `Stock: ${p.stock}` : 'Agotado'}
              </Text>
              <TouchableOpacity
                style={[styles.boton, p.stock < 1 && { opacity: 0.4 }]}
                onPress={() => agregar(p)}
                disabled={p.stock < 1}
              >
                <Text style={styles.botonTexto}>Agregar</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <Text style={styles.titulo}>MI CARRITO ({cantidadTotal})</Text>
        <View style={styles.carrito}>
          {!carrito.length ? <Text style={{ color: C.suave }}>Aún no agregaste prendas.</Text> : null}
          {carrito.map((l) => (
            <View key={`${l.codigo}-${l.talla}`} style={styles.linea}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', color: C.texto }}>{l.nombre}</Text>
                <Text style={{ color: C.suave }}>Talla {l.talla} · {moneda(l.precio)}</Text>
              </View>
              <TouchableOpacity style={styles.mas} onPress={() => mover(l, -1)}>
                <Text style={styles.masTexto}>−</Text>
              </TouchableOpacity>
              <Text style={{ width: 28, textAlign: 'center', fontWeight: '600', color: C.texto }}>{l.cantidad}</Text>
              <TouchableOpacity style={styles.mas} onPress={() => mover(l, 1)}>
                <Text style={styles.masTexto}>+</Text>
              </TouchableOpacity>
            </View>
          ))}
          <View style={styles.totalFila}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: C.texto }}>Total</Text>
            <Text style={{ fontSize: 18, fontWeight: '600', color: C.marron }}>{moneda(total)}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity
              style={[styles.boton, { flex: 1, backgroundColor: C.suave }]}
              onPress={() => setCarrito([])}
            >
              <Text style={styles.botonTexto}>Vaciar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.boton, { flex: 2 }]} onPress={finalizar}>
              <Text style={styles.botonTexto}>Finalizar compra</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

export default index

const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.fondo,
  },
  banner: {
    height: 170,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  bannerTitulo: {
    color: 'white',
    fontSize: 24,
    fontFamily: SERIF,
    letterSpacing: 3,
    textAlign: 'center',
  },
  bannerTexto: {
    color: '#E8DCCB',
    fontSize: 15,
    marginTop: 8,
    textAlign: 'center',
  },
  contenido: {
    padding: 16,
    gap: 14,
  },
  titulo: {
    fontSize: 18,
    fontFamily: SERIF,
    letterSpacing: 2,
    color: C.texto,
  },
  chip: {
    borderWidth: 1,
    borderColor: C.marron,
    backgroundColor: 'transparent',
    borderRadius: 2,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  chipActivo: {
    backgroundColor: C.marron,
  },
  chipTexto: {
    color: C.marron,
    fontWeight: '600',
  },
  vacio: {
    textAlign: 'center',
    color: C.suave,
    marginVertical: 20,
  },
  grilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  tarjeta: {
    width: '48%',
    backgroundColor: C.superficie,
    borderRadius: 4,
    padding: 10,
    gap: 4,
    borderWidth: 1,
    borderColor: C.borde,
  },
  foto: {
    height: 100,
    backgroundColor: C.arena,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nombre: {
    fontWeight: '600',
    color: C.texto,
    minHeight: 38,
    marginTop: 4,
  },
  precio: {
    color: C.marron,
    fontWeight: '600',
    fontSize: 16,
  },
  tallas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  talla: {
    borderWidth: 1,
    borderColor: C.borde,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tallaActiva: {
    backgroundColor: C.marron,
    borderColor: C.marron,
  },
  tallaTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: C.texto,
  },
  boton: {
    backgroundColor: C.marron,
    borderRadius: 2,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  botonTexto: {
    color: 'white',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  carrito: {
    backgroundColor: C.superficie,
    borderRadius: 4,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: C.borde,
    marginBottom: 30,
  },
  linea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mas: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: C.arena,
    justifyContent: 'center',
    alignItems: 'center',
  },
  masTexto: {
    fontWeight: '600',
    fontSize: 18,
    color: C.marron,
  },
  totalFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: C.borde,
    paddingTop: 10,
  },
});
