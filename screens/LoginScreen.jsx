import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from "react-native";
import { Ionicons, Feather, FontAwesome } from "@expo/vector-icons";

export default function Login() {
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [remember, setRemember] = useState(false);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Log In</Text>
                <Text style={styles.subtitle}>
                    Please sign in to your existing account
                </Text>
            </View>
            <View style={styles.form}>
                <Text style={styles.label}>EMAIL</Text>
                <TextInput
                    placeholder="example@gmail.com"
                    style={styles.input}
                />

                <Text style={styles.label}>PASSWORD</Text>

                <View style={styles.passwordContainer}>
                    <TextInput
                        placeholder="••••••••••"
                        secureTextEntry={!passwordVisible}
                        style={styles.passwordInput}
                    />

                    <TouchableOpacity
                        onPress={() => setPasswordVisible(!passwordVisible)}
                    >
                        <Feather
                            name={passwordVisible ? "eye-off" : "eye"}
                            size={20}
                            color="#777"
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.options}>
                    <TouchableOpacity
                        style={styles.remember}
                        onPress={() => setRemember(!remember)}
                    >
                        <Ionicons
                            name={remember ? "checkbox" : "square-outline"}
                            size={20}
                            color="#FF7A00"
                        />
                        <Text style={styles.rememberText}> Remember me</Text>
                    </TouchableOpacity>

                    <Text style={styles.forgot}>Forgot Password</Text>
                </View>

                <TouchableOpacity 
                    style={styles.loginButton}
                >
                    <Text style={styles.loginText}>LOG IN</Text>
                </TouchableOpacity>

                <Text style={styles.signup}>
                    Don&apos;t have an account?
                    <Text style={styles.signupLink}>SIGN UP</Text>
                </Text>
                <Text style={styles.or}>Or</Text>
                <View style={styles.socials}>
                    <View style={[styles.socialIcon, { backgroundColor: "#3b5998" }]}>
                        <FontAwesome name="facebook" size={20} color="#fff" />
                    </View>

                    <View style={[styles.socialIcon, { backgroundColor: "#1DA1F2" }]}>
                        <FontAwesome name="twitter" size={20} color="#fff" />
                    </View>

                    <View style={[styles.socialIcon, { backgroundColor: "#000" }]}>
                        <Ionicons name="logo-apple" size={20} color="#fff" />
                    </View>
                </View>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f4f4f4",
    },

    header: {
        backgroundColor: "#0B0E2B",
        padding: 40,
        paddingTop:140,
        alignItems: "center",
    },

    title: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
    },

    subtitle: {
        color: "#aaa",
        marginTop: 8,
    },

    form: {
        padding: 25,
        backgroundColor: "#f4f4f4",
        borderTopLeftRadius:20,
        borderTopRightRadius:20,
        marginTop:-20
    },

    label: {
        fontSize: 12,
        color: "#777",
        marginBottom: 6,
        marginTop: 15,
    },

    input: {
        backgroundColor: "#e9eef3",
        padding: 14,
        borderRadius: 10,
    },

    passwordContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#e9eef3",
        borderRadius: 10,
        paddingHorizontal: 12,
    },

    passwordInput: {
        flex: 1,
        padding: 14,
    },

    options: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 12,
    },

    remember: {
        flexDirection: "row",
        alignItems: "center",
    },

    rememberText: {
        color: "#777",
    },

    forgot: {
        color: "#FF7A00",
    },

    loginButton: {
        backgroundColor: "#FF7A00",
        padding: 16,
        borderRadius: 12,
        marginTop: 20,
        alignItems: "center",
    },

    loginText: {
        color: "#fff",
        fontWeight: "bold",
    },

    signup: {
        textAlign: "center",
        marginTop: 20,
        color: "#777",
    },

    signupLink: {
        color: "#FF7A00",
        fontWeight: "bold",
    },

    or: {
        textAlign: "center",
        marginTop: 20,
        color: "#777",
    },

    socials: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 15,
    },

    socialIcon: {
        width: 45,
        height: 45,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        marginHorizontal: 8,
    },
});