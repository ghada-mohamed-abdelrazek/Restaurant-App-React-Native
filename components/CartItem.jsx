import {
    View,
    Text,
    Image,
    TouchableOpacity,
} from 'react-native';
import { useEffect, useState } from 'react';
export default function CartItem({ item, update }) {
    const [price, setPrice] = useState(0);
    const handlePrice = ({ price, quantity }) => {
        setPrice(price * quantity);
    };

    useEffect(() => {
        handlePrice({ price: item.idMeal, quantity: item.quantity });
    }, [item.idMeal, item.quantity]);

    return (
        <>
            <View className="flex flex-row gap-5 overflow-hidden rounded-xl bg-white shadow-md shadow-black mb-5">
                <View>
                    <Image
                        source={{ uri: item.strMealThumb }}
                        style={{ width: 100, height: 100 }}
                        resizeMode="cover"
                    />
                </View>
                <View className="py-3 flex-1 pr-5">
                    <View className='mb-5'>
                        <Text className="text-xl font-semibold">{item.strMeal}</Text>
                    </View>
                    <View className='flex flex-row items-center justify-between '>
                        <Text className='text-lg font-bold'>${price}</Text>
                        <View className='flex flex-row gap-1 items-center'>
                            <TouchableOpacity onPress={() => { update(item, 1) }} className='bg-orange-400 flex justify-center items-center w-5 h-5 '><Text className='text-white font-bold'>+</Text></TouchableOpacity>
                            <Text className='text-lg font-bold'>{item.quantity}</Text>
                            <TouchableOpacity onPress={() => { update(item, -1) }} className='bg-orange-400 flex justify-center items-center w-5 h-5 '><Text className='text-white font-bold'>-</Text></TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>

        </>
    );
}