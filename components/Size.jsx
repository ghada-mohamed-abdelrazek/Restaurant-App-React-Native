import { Text, StyleSheet, Pressable } from 'react-native';
export default function Size({ num, press, numSelected }) {
    return (
        <Pressable
            style={[styles.container, { backgroundColor: num === numSelected ? '#ffd27c' : '#ecf0f4' }]}
            onPress={press}>
            <Text style={{ color: num === numSelected ? 'white' : 'black' }}>{num}</Text>
        </Pressable>
    );
}
export const styles = StyleSheet.create({
    container: {
        width: 40,
        height: 40,
        borderRadius: 25,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 1,
    },

    textIcon: {
        fontSize: 20,
    },
    textMain: {
        color: 'black',
        textTransform: 'capitalize',
        fontWeight: 'bold',
    },
});