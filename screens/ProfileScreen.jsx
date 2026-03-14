import * as ImagePicker from 'expo-image-picker';

import {
    View,
    Text,
    ScrollView,
    Pressable,
    Image,
    TouchableOpacity,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { useTheme } from 'context/ThemeContext';
import AntDesign from '@expo/vector-icons/AntDesign';
export default function Profile() {
    const { theme, toggleTheme } = useTheme();
    const [img, setImg] = useState('');
    async function ChangeProfile() {
        let gallery = await ImagePicker.launchImageLibraryAsync();
        setImg(gallery.assets[0].uri);
    }

    return (
        <>
            <ScrollView>
                <View
                    className={theme === 'light' ? 'flex-1 bg-white px-6 py-5' : 'flex-1 bg-black px-6 py-5'}>
                    <View className="relative items-center">
                        <View
                            className={
                                theme === 'light'
                                    ? 'mx-auto mb-5 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-2 border-black'
                                    : 'mx-auto mb-5 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-2 border-white'
                            }>
                            {img !== '' ? (
                                <Image source={{ uri: img }} style={{ width: '100%', height: '100%' }} />
                            ) : (
                                <Ionicons name="person" size={50} color="gray" />
                            )}
                        </View>
                        <Pressable
                            onPress={() => {
                                setImg('');
                            }}
                            className="absolute left-28 top-6 h-10 w-10 items-center justify-center rounded-full bg-gray-400">
                            <Text className="text-2xl text-white">X</Text>
                        </Pressable>
                        <Pressable
                            onPress={() => {
                                ChangeProfile();
                            }}
                            className="absolute bottom-6 right-28 h-10 w-10 items-center justify-center rounded-full bg-orange-400">
                            <Text className="text-2xl text-white">+</Text>
                        </Pressable>
                    </View>
                    <Text
                        className={`mb-2 text-xl font-semibold ${theme === 'light' ? 'text-black' : 'text-white'
                            }`}>
                        Full Name
                    </Text>
                    <View className=" mb-5 rounded-xl px-3 py-4" style={{ backgroundColor: '#f0f5fa' }}>
                        <Text className="text-lg font-medium" style={{ color: '#9fa2b0' }}>
                            Ahmed Ali Naser
                        </Text>
                    </View>
                    <Text
                        className={`mb-2 text-xl font-semibold ${theme === 'light' ? 'text-black' : 'text-white'
                            }`}>
                        Email
                    </Text>
                    <View className=" mb-5 rounded-xl px-3 py-4" style={{ backgroundColor: '#f0f5fa' }}>
                        <Text className="text-lg font-medium" style={{ color: '#9fa2b0' }}>
                            Ahmed@gmail.com
                        </Text>
                    </View>
                    <Text
                        className={`mb-2 text-xl font-semibold ${theme === 'light' ? 'text-black' : 'text-white'
                            }`}>
                        Phone Number
                    </Text>
                    <View className=" mb-5 rounded-xl px-3 py-4" style={{ backgroundColor: '#f0f5fa' }}>
                        <Text className="text-lg font-medium" style={{ color: '#9fa2b0' }}>
                            09965884988
                        </Text>
                    </View>
                    <Text
                        className={`mb-2 text-xl font-semibold ${theme === 'light' ? 'text-black' : 'text-white'
                            }`}>
                        Bio
                    </Text>
                    <View className=" mb-5 rounded-xl px-3 py-4" style={{ backgroundColor: '#f0f5fa' }}>
                        <Text className="text-lg font-medium" style={{ color: '#9fa2b0' }}>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => toggleTheme()}
                        className="flex w-full items-center rounded-full bg-orange-400 px-3 py-5">
                        <View className="flex flex-row gap-3">
                            <Text className="text-xl font-semibold text-white">{theme}</Text>
                            {theme === 'light' ? (
                                <AntDesign name="sun" size={26} color="white" />
                            ) : (
                                <AntDesign name="moon" size={24} color="white" />
                            )}
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </>
    );
}