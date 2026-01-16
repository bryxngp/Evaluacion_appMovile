import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Tarjeta from '../component/Tarjeta'

export default function ApiScreen() {
  const [data, setData] = useState([])

  async function leer() {
    const resp = await fetch('https://jritsqmet.github.io/web-api/musica.json');
    const json = await resp.json();
    setData(json.musica);
  }

  useEffect(() => {
    leer()
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Lista Externa </Text>
      <FlatList
        data={data}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }) => (
          <Tarjeta datos={item} />
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    fontSize: 24,
    textAlign: 'center',
    marginVertical: 15,
    fontWeight: 'bold'
  }
})