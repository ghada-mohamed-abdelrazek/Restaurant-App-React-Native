import { View, Text } from "react-native";
export default function IngItem({ text }) {
    return (
        <View className="shadow-md shadow-black  py-2 px-3 bg-white rounded-3xl">
            <Text className="font-bold" >{text}</Text>
        </View>
    );
}