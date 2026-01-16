import { StyleSheet, Text, View, TextInput, Button, FlatList, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase/config';
import Informacion from '../component/Informacion';

export default function LeerScreen() {
  const [idBuscar, setIdBuscar] = useState('');
  const [lista, setLista] = useState<any>([]);

  useEffect(() => {
    obtenerProductos();
  }, []);

  async function obtenerProductos() {
    const { data } = await supabase.from('productos').select('*');
    setLista(data);
  }

  async function buscarPorId() {
    const { data, error } = await supabase
      .from('productos')
      .select('*')
      .eq('id', idBuscar)
      .single();

    if (data) {
      Alert.alert('Resultado', `ID: ${data.id}
        \nNombre: ${data.nombre}
        \nPrecio: ${data.precio}`);
    } else {
      Alert.alert('Error', 'No se encontró el registro');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.id}>Buscar por ID</Text>
      <TextInput
        style={styles.input}
        placeholder="ID"
        value={idBuscar}
        onChangeText={setIdBuscar}
      />
      <Button title="Buscar" onPress={buscarPorId} />

      <Text style={[styles.id, { marginTop: 20 }]}>Lista de Productos</Text>
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Informacion datos={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  id: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: '#68b7d6'
  }
});