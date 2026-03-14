import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';

import { useCallback, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CartItem from 'components/CartItem';
import { useFocusEffect } from '@react-navigation/native';

export default function Cart() {
  const [cart, setCart] = useState([]);
  async function GetFromStorage(item) {
    try {
      const data = await AsyncStorage.getItem('cart');
      const cart = data ? JSON.parse(data) : [];
      console.log(cart.length);
      setCart(cart);
    } catch (e) {
      console.log(e);
    }
  }
  async function Update(item, num) {
    try {
      const data = await AsyncStorage.getItem('cart');
      const cart = data ? JSON.parse(data) : [];

      const index = cart.findIndex((ele) => ele.idMeal === item.idMeal);
      console.log(item.quantity);
      if (index !== -1) {
        if (num > 0) {
          cart[index].quantity += num;
        } else if (cart[index].quantity > 1) {
          cart[index].quantity += num;
        }
      }

      await AsyncStorage.setItem('cart', JSON.stringify(cart));
      setCart(cart);
    } catch (e) {
      console.log(e);
    }
  }

  async function Buy() {
    await AsyncStorage.clear();
    setCart([]);
  }

  useFocusEffect(
    useCallback(() => {
      GetFromStorage();
    }, [])
  );

  return (
    <>
      {cart.length === 0 ? (
        <View className="flex flex-1 items-center justify-center bg-white ">
          <Text className="text-3xl font-bold text-orange-400">Go Shopping and Add Items!</Text>
        </View>
      ) : (
        <View className="flex flex-1 bg-white px-5 py-10">
          <FlatList
            data={cart}
            renderItem={({ item }) => <CartItem item={item} update={Update} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, marginBottom: 10, marginTop: 10 }}
          />
          <TouchableOpacity
            onPress={() => Buy()}
            className="flex items-center justify-center rounded-full bg-orange-400 px-2 py-3">
            <Text className="font-bold text-white">Buy</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
}