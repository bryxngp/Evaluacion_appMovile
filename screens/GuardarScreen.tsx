import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import React, { useState } from 'react';
import { supabase } from '../supabase/config';

export default function GuardarScreen() {
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState(0);
  const [categoria, setCategoria] = useState("");

  async function guardarProducto() {
    if (!id || !nombre || !precio || !categoria) {
      Alert.alert('Por favor complete todos los campos.');
      return;
    }

    const { error } = await supabase
      .from('productos')
      .insert({
        id: id,
        nombre: nombre,
        precio: (precio),
        categoria: categoria,
      });

    if (error) {
      Alert.alert('Error', 'No se pudo guardar.');
    } else {
      Alert.alert(' Se registro correctamente');
      setId("");
      setNombre("");
      setPrecio(0);
      setCategoria("");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Guardar Producto</Text>

      <TextInput
        style={styles.input}
        placeholder="Id"
        value={id}
        onChangeText={setId}
      />

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Precio"
        value={precio}
        onChangeText={setPrecio}
      />

      <TextInput
        style={styles.input}
        placeholder="Categoría"
        value={categoria}
        onChangeText={setCategoria}
      />

      <View>
        <Button
          title="Registrar"
          onPress={guardarProducto}
          
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center'
  },
  title: {
    fontSize: 30,
    marginBottom: 40,
    textAlign: 'center',

  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    textAlign: 'center'
  },
 
});