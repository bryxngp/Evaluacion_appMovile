import { Alert, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'

export default function Tarjeta(props: any) {
    
    return (
        <TouchableOpacity
            style={styles.container}
        >
            <View>
                <Text style={styles.tituloTxt}>{props.datos.title}</Text>
            </View>
            <View style={styles.fila}>
                <Image
                    style={styles.img}
                    source={{ uri: props.datos.media.cover_image }}
                />
                <Text style={styles.artista}>{props.datos.artist.name}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#B284BE",
        height: 160,
        margin: 8,
        paddingHorizontal: 20,
        borderWidth: 3,
        borderColor: "#702963",
        borderRadius: 20,
        justifyContent: 'center'
    },
    fila: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    img: {
        height: 100,
        width: 100,
        resizeMode: "contain",
        borderRadius: 10
    },
    tituloTxt: {
        fontSize: 20,
        textAlign: "center",
        fontWeight: 'bold',
        color: 'white'
    },
    artista: {
        marginLeft: 10,
        width: "60%",
        color: "white",
        fontSize: 16,
        justifyContent:'center'
    }
})