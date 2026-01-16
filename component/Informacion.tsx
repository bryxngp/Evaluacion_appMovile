import { StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import React from 'react';

export default function Informacion(props: any) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => Alert.alert('Información', 
        `ID: ${props.datos.id}
        \nNombre: ${props.datos.nombre}
        \nPrecio: ${props.datos.precio}
        \nCategoría: ${props.datos.categoria}`)}
    >
      <Text style={styles.texto}>Producto: {props.datos.nombre}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    marginVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  texto: {
    fontSize: 16,
    fontWeight: 'bold'
  }
});