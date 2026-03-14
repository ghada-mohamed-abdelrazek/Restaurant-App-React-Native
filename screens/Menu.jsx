import {  FlatList, ActivityIndicator, View } from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";
import MealCard from "../components/MealCard";
import SearchBar from "../components/SearchBar";
export default function Meals() {

    const [meals, setMeals] = useState([]);
    const [filteredMeals, setFilteredMeals] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");
    async function fetchMeals() {
        try {
            setIsLoading(true);
            const res = await axios.get(
                "https://www.themealdb.com/api/json/v1/1/search.php?f=c"
            );
            setMeals(res.data.meals);
            setFilteredMeals(res.data.meals);
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    }
    useEffect(() => {
        fetchMeals();
    }, []);
    async function handleRefreshing() {
        setRefreshing(true);
        await fetchMeals();
        setRefreshing(false);
    }

    function handleSearch(text) {

        setSearch(text);

        const filtered = meals.filter(meal =>
            meal.strMeal.toLowerCase().includes(text.toLowerCase())
        );

        setFilteredMeals(filtered);
    }

    return (
        <View className="flex-1 bg-gray-100 p-4 mt-4">
            <SearchBar
                search={search}
                onSearch={handleSearch}
            />
            <FlatList
                data={filteredMeals}
                keyExtractor={(item) => item.idMeal}
                renderItem={({ item }) => (
                    <MealCard meal={item} />
                )}
                numColumns={2}
                refreshing={refreshing}
                onRefresh={handleRefreshing}
                columnWrapperStyle={{
                    justifyContent: "space-between"
                }}
            />
            {isLoading && <ActivityIndicator size={50} />}
        </View>
    );
}