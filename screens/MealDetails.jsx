import { View, Text, Image, FlatList, Pressable, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import axios from 'axios';
import IngItem from 'components/IngItem';
import RestDetails from 'components/RestDetails';
import Size from 'components/Size';

export default function Detilas({ route, navigation }) {
    const [item, setItem] = useState([]);
    const [ingredients, setIngredients] = useState([]);
    const [numSelected, setSelectedNum] = useState(10);
    const { id } = route.params;
    async function StoreToStorage(item) {
        try {
            const data = await AsyncStorage.getItem('cart');
            const cart = data ? JSON.parse(data) : [];
            const index = cart.findIndex((ele) => ele.idMeal === item.idMeal);

            if (index === -1) {
                const newItem = { ...item, quantity: 1 };
                cart.push(newItem);
            } else {
                cart[index].quantity += 1;
            }
            await AsyncStorage.setItem('cart', JSON.stringify(cart));
            console.log(cart);
        } catch (e) {
            console.log(e);
        }
    }
    function getIngredients(meal) {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            if (ingredient && ingredient.trim() !== '') {
                ingredients.push(ingredient);
            }
        }
        setIngredients(ingredients);
    }

    async function LookForMeal() {
        try {
            const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
            setItem(res.data.meals[0]);
            getIngredients(res.data.meals[0]);
            console.log(id);
        } catch (e) {
            console.log(e);
        }
    }

    useEffect(() => {
        LookForMeal();
    }, []);

    return (
        <>
            <View className="flex h-screen   justify-between gap-1  bg-white py-5">
                <View>
                    <View className="border-b-1 mb-5 px-2 flex w-full flex-row items-center gap-1 border-b-2 border-gray-300">
                        <Pressable
                            onPress={() => {
                                navigation.goBack();
                            }}>
                            <Ionicons name="caret-back" size={24} color="black" />
                        </Pressable>
                        <Text className="text-3xl font-bold">Detilas</Text>
                    </View>
                    <View className="px-5">
                        <View className=" mx-auto w-96 flex-row justify-center rounded-xl bg-orange-300 py-3">
                            <Image
                                source={{ uri: item?.strMealThumb }}
                                style={{ width: 150, height: 150 }}
                                resizeMode="contain"
                            />
                        </View>
                        <Text className="mt-3 text-2xl font-bold">{item.strMeal}</Text>
                        <RestDetails.jsx title={item.strArea} rate={5} delivery={'20 EGP'} time={45} />
                        <View className="mb-5 flex flex-row items-center gap-2">
                            <Text className="text-xl font-semibold">Size :</Text>
                            <View>
                                <FlatList
                                    data={[10, 14, 40]}
                                    renderItem={({ item }) => (
                                        <Size
                                            num={item}
                                            press={() => {
                                                setSelectedNum(item);
                                            }}
                                            numSelected={numSelected}
                                        />
                                    )}
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{ gap: 12, margin: 5 }}
                                />
                            </View>
                        </View>
                        <View>
                            <Text className="text-xl  font-semibold capitalize">Ingredients</Text>
                            <View>
                                <FlatList
                                    data={ingredients}
                                    renderItem={({ item }) => <IngItem text={item} />}
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{ gap: 12, marginBottom: 10, marginTop: 10 }}
                                />
                            </View>
                        </View>
                    </View>
                </View>
                <View className="ms-2 flex flex-row items-center justify-between rounded-3xl bg-gray-300 px-5 py-6">
                    <Text className="text-xl font-bold">${item.idMeal}</Text>
                    <TouchableOpacity
                        onPress={() => {
                            StoreToStorage(item);
                        }}
                        className="rounded-full bg-orange-400 px-3 py-2">
                        <Text className="font-bold text-white">Add To Cart</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
}