import { StyleSheet, Text, View, TextInput, Button, Alert, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { supabase } from '../supabase/config'

export default function EditarScreen() {
  const [id, setId] = useState("")
  const [nombre, setNombre] = useState("")
  const [precio, setPrecio] = useState(0)
  const [categoria, setCategoria] = useState("")

  async function editar() {
    const { error } = await supabase
      .from('productos')
      .update({
        nombre: nombre,
        precio:(precio),
        categoria: categoria
      })
      .eq('id', id)

    if (!error) {
      Alert.alert('El registro se a editado')
      limpiar()
    }
  }

  function confirmarEliminar() {
    Alert.alert('Alerta', '¿Desea eliminar este registro?', [
      { text: 'Cancelar' },
      { text: 'Eliminar', onPress: eliminar }
    ])
  }

  async function eliminar() {
    const { error } = await supabase.from('productos').delete().eq('id', id)
    if (!error) {
      Alert.alert( 'Registro borrado')
      limpiar()
    }
  }

  function limpiar() {
    setId(""); 
    setNombre(""); 
    setPrecio(0); 
    setCategoria("")
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.titulo}>Editar</Text>

      <TextInput placeholder="id" style={styles.inputNombre} onChangeText={setId} value={id} />

      <View >
        <TextInput placeholder="Monto"
          style={styles.inputNombre}
          onChangeText={setPrecio}
          value={+precio} />
        <TextInput
          placeholder="Categoría"
          style={styles.inputNombre}
          onChangeText={setCategoria}
          value={categoria} />
      </View>

      <TextInput placeholder="Nombre del producto" style={styles.inputNombre} onChangeText={setNombre} value={nombre} />

      <View >
        <Button title="Editar" onPress={editar} />
      </View>




      <Text style={styles.titulo}>Eliminar</Text>
      <View >
        <TextInput placeholder="Ingresar id" style={styles.inputNombre} onChangeText={setId} value={id} />
        <View>
          <Button title="Eliminar" onPress={confirmarEliminar} color="red" />
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff'
  },
  titulo: {
    fontSize: 35,
    textAlign: 'center',
    marginVertical: 20,
   
  },
  inputNombre: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 15,
    textAlign: 'center',
    borderRadius: 5
  },



})