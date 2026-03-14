import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import Octicons from '@expo/vector-icons/Octicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
export default function ResturantDetilas({ title, rate, delivery, time }) {
  return (
    <View>
      <Text style={styles.textMain}>{title}</Text>
      {/* <View style={styles.container}>
                {
                    meals.map((item, index) => {
                        return <View key={index} style={[styles.container,{marginBottom:0}]}>
                            <Text style={styles.textSec}>{item}</Text>
                            {index == meals.length - 1 ? '' : <Octicons name="dot-fill" size={10} color="grey" />}
                        </View>
                    })
                }
            </View> */}
      <View style={[styles.container, { gap: 20 }]}>
        <View style={styles.container}>
          <MaterialIcons name="star-border" size={24} style={styles.icon} />
          <Text style={[styles.textIcon, { fontWeight: 'bold' }]}>{rate}</Text>
        </View>
        <View style={styles.container}>
          <MaterialCommunityIcons name="truck-fast-outline" size={24} style={styles.icon} />
          <Text style={styles.textIcon}>{delivery}</Text>
        </View>
        <View style={styles.container}>
          <AntDesign name="clock-circle" size={20} style={styles.icon} />
          <Text style={styles.textIcon}>{time} min</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'start',
    gap: 4,
    alignItems: 'center',
    marginVertical: 5,
  },
  img: {
    width: 300,
    height: 150,
    borderRadius: 15,
    marginBottom: 10,
  },
  textMain: {
    color: 'black',
    textTransform: 'capitalize',
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  textSec: {
    color: 'grey',
    textTransform: 'capitalize',
    fontSize: 14,
  },
  textIcon: {
    color: 'black',
    textTransform: 'capitalize',
    fontSize: 16,
  },
  icon: {
    color: '#ff7622',
  },
});