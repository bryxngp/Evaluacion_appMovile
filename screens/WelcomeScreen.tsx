import { View, Text, Button, StyleSheet, ImageBackground } from 'react-native';

export default function WelcomeScreen({ navigation }: any) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>BIENVENIDO</Text>


            <Text style={styles.studentName}>Bryan Guanoluisa</Text>

            <Button
                title="Ingresar"
                onPress={() => navigation.navigate('MainTabs')}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10
    },
    studentName: {
        fontSize: 18,
        color: '#333',
        marginBottom: 30,
        fontStyle: 'italic'
    }
});