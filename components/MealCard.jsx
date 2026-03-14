import { View, Text, Image, TouchableOpacity,  } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

export default function MealCard({ meal }) {
    return (
        <View className="bg-white  rounded-xl mb-4 shadow w-[48%]">
            <Image
                source={{ uri: meal.strMealThumb }}
                className="w-full h-32  rounded-lg"
            />
            <Text className="font-bold px-4 mt-2">
                {meal.strMeal}
            </Text>
            <Text className="text-gray-500 px-4">
                {meal.strCategory}
            </Text>
            <View className="flex-row justify-between items-center mt-3 p-4 ">
                <Text className="font-bold mt-2  ">
                    $ {meal.idMeal}
                </Text>
                <TouchableOpacity className="bg-orange-500 w-9 h-9 rounded-full items-center justify-center ">
                    <Ionicons
                        name="add"
                        size={20}
                        color="white"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}