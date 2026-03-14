import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Image,
    ScrollView,
    TouchableOpacity
} from "react-native";

export default function Home() {
    const categories = [
        "🔥 All",
        "🌭 Hot Dog",
        "🍔 Burger",
        "🍕 Pizza",
        "🍗 Chicken",
        "🍣 Sushi",
        "🥗 Salad",
        "🍟 Fries",
        "🥤 Drinks"
    ];
    const restaurants = [
        {
            id: 1,
            name: "Rose Garden Restaurant",
            image: require("../assets/images/restaurant1.jpeg"),
        },
        {
            id: 2,
            name: "Burger House",
            image: require("../assets/images/restaurant2.jpeg"),
        },
        {
            id: 3,
            name: "Pizza Palace",
            image: require("../assets/images/restaurant3.jpeg"),
        },
    ];
    return (
        <ScrollView style={styles.container}>

            <View style={styles.topHeader}>
                <TouchableOpacity style={styles.menuBtn}>
                    <Text style={{ fontSize: 18 }}>☰</Text>
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.deliver}>DELIVER TO</Text>

                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Text style={styles.location}>Halal Lab office</Text>
                        <Text style={{ marginLeft: 4 }}>▼</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.cart}>
                    <Text style={{ color: "#fff", fontSize: 18 }}>🛍</Text>

                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>2</Text>
                    </View>
                </TouchableOpacity>

            </View>


            <Text style={styles.greeting}>
                Hey Halal, <Text style={styles.bold}>Good Afternoon!</Text>
            </Text>

            <TextInput
                placeholder="Search dishes, restaurants"
                style={styles.search}
            />

            <View style={styles.categoryHeader}>
                <Text style={styles.sectionTitle}>All Categories</Text>
                <Text style={styles.seeAll}>See All</Text>
            </View>


            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginTop: 15 }}
            >

                {categories.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={index === 0 ? styles.activeCategory : styles.category}
                        onPress={() => console.log(item)}
                    >
                        <Text>{item}</Text>
                    </TouchableOpacity>
                ))}

            </ScrollView>


            <View style={styles.categoryHeader}>
                <Text style={styles.sectionTitle}>Open Restaurants</Text>
                <Text style={styles.seeAll}>See All</Text>
            </View>


            {restaurants.map((restaurant) => (
                <View key={restaurant.id} style={styles.card}>

                    <Image
                        source={restaurant.image}
                        style={styles.image}
                        resizeMode="cover"
                    />

                    <Text style={styles.restaurantName}>
                        {restaurant.name}
                    </Text>

                    <Text style={styles.restaurantDesc}>
                        Burger - Chicken - Rice - Wings
                    </Text>

                    <View style={styles.info}>
                        <Text style={styles.infoItem}>⭐ 4.7</Text>
                        <Text style={styles.infoItem}>🚚 Free</Text>
                        <Text style={styles.infoItem}>⏱ 20 min</Text>
                    </View>

                </View>
            ))}

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: "#fff",
    },
    topHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 40
    },
    menuBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#f3f3f3",
        justifyContent: "center",
        alignItems: "center"
    },

    cart: {
        width: 45,
        height: 45,
        borderRadius: 22,
        backgroundColor: "#1E1E2C",
        justifyContent: "center",
        alignItems: "center"
    },

    badge: {
        position: "absolute",
        top: -5,
        right: -5,
        backgroundColor: "#FF7A00",
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center"
    },

    badgeText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "bold"
    },
    header: {
        flex: 1,
        marginLeft: 10
    },

    deliver: {
        color: "#FF7A00",
        fontSize: 12,
        fontWeight: "600",
    },

    location: {
        fontSize: 16,
        fontWeight: "bold",
    },

    greeting: {
        marginTop: 15,
        fontSize: 18,
    },

    bold: {
        fontWeight: "bold",
    },

    search: {
        backgroundColor: "#f2f2f2",
        padding: 15,
        borderRadius: 12,
        marginTop: 15,
    },

    categoryHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 25,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
    },

    seeAll: {
        color: "#999",
    },

    activeCategory:{
        backgroundColor: "#FFD580",
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 20,
        marginRight: 10,
    },

    category: {
        backgroundColor: "#eee",
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 20,
        marginRight: 10,
    },

    card: {
        marginTop: 20,
    },

    image: {
        height: 200,
        borderRadius: 15,
        width: 350
    },

    restaurantName: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10,
    },

    restaurantDesc: {
        color: "#777",
        marginTop: 4,
    },

    info: {
        flexDirection: "row",
        gap: 15,
        marginTop: 6,
    },
});