import Ionicons from "@expo/vector-icons/Ionicons";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Image, ScrollView, StyleSheet } from "react-native";
import { Text, View, TextInput } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

export default function HomePage() {
    return <>
        <View
            style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                padding: 12,
                gap: 4,
                backgroundColor: "transparent",
            }}
        >
            <View style={styles.appBar}>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "flex-end",
                        alignItems: "center",
                    }}
                >
                    <View style={styles.iconCircale}>
                        <Ionicons name="menu" size={24} color="#181C2E" />
                    </View>
                    <View>
                        <Text style={styles.header1}>Deliver to</Text>
                        <Text style={styles.header2}>Halal Lab office ▼</Text>
                    </View>
                </View>
                <View style={styles.iconBag}>
                    <Ionicons name="bag" size={22} color="white" />
                </View>
                <StatusBar style="dark" />
            </View>
            <Text style={{ fontSize: 14 }}>Hey Halal, Good Afternoon!</Text>
            <TextInput
                style={[styles.SearchTextInput, { padding: 16 }]}
                placeholder="Search dishes, restaurants"
            />
            <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 8,
                    alignItems: "center",
                }}
            >
                <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                    All Categories
                </Text>
                <Text>See All ▷</Text>
            </View>
            <View style={{ display: "flex", flexDirection: "row", gap: 8 }}>
                <ScrollView horizontal style={{ marginTop: 8 }}>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 6,
                            backgroundColor: "#FFD27C",
                            borderRadius: 50,
                            padding: 6,
                            width: 90
                        }}
                    >
                        <Image
                            source={require("../assets/images/all.jpg")}
                            style={{ width: 40, height: 40, borderRadius: 50 }}
                        />
                        <Text style={{ color: "#32343E" }}>All</Text>
                    </View>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 4,
                            borderRadius: 50,
                            padding: 6,
                        }}
                    >
                        <Image
                            source={require("../assets/images/hotdog.webp")}
                            style={{ width: 45, height: 45, borderRadius: 50 }}
                        />
                        <Text style={{ color: "#32343E" }}>Hot Dog</Text>
                    </View>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 4,
                            borderRadius: 50,
                            padding: 6,
                        }}
                    >
                        <Image
                            source={require("../assets/images/burger.jpg")}
                            style={{ width: 45, height: 45, borderRadius: 50 }}
                        />
                        <Text style={{ color: "#32343E" }}>Burger</Text>
                    </View>
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 4,
                            borderRadius: 50,
                            padding: 6,
                        }}
                    >
                        <Image
                            source={require("../assets/images/hotdog.webp")}
                            style={{ width: 45, height: 45, borderRadius: 50 }}
                        />
                        <Text style={{ color: "#32343E" }}>Hot Dog</Text>
                    </View>
                </ScrollView>
            </View>
            <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 8,
                    alignItems: "center",
                }}
            >
                <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                    Open Restaurants
                </Text>
                <Text>See All ▷</Text>
            </View>
            <ScrollView style={{ margin: 10, marginTop: 18, gap: 12 }}>
                <View style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                    <View>
                        <Image
                            source={require("../assets/images/food.jpg")}
                            style={{ width: "100%", height: 160, borderRadius: 10 }}
                        />
                        <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 8 }}>
                            Rose Garden Restaurant
                        </Text>
                        <Text style={{ color: "#A0A5BA" }}>
                            Burger - Chiken - Riche - Wings{" "}
                        </Text>

                        <View
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 12,
                                marginTop: 4,
                            }}
                        >
                            <View
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <Entypo name="star-outlined" size={24} color="#FF7622" />
                                <Text style={{ fontWeight: "bold" }}>4.7</Text>
                            </View>

                            <View
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <FontAwesome5
                                    name="shipping-fast"
                                    size={22}
                                    color="#FF7622"
                                />
                                <Text style={{ fontWeight: "bold" }}>Free</Text>
                            </View>
                            <View
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <FontAwesome6 name="clock" size={24} color="#FF7622" />
                                <Text style={{ fontWeight: "bold" }}>20 min</Text>
                            </View>
                        </View>
                    </View>
                    <View>
                        <Image
                            source={require("../assets/images/food.jpg")}
                            style={{ width: "100%", height: 160, borderRadius: 10 }}
                        />
                        <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 8 }}>
                            Rose Garden Restaurant
                        </Text>
                        <Text style={{ color: "#A0A5BA" }}>
                            Burger - Chiken - Riche - Wings{" "}
                        </Text>

                        <View
                            style={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 12,
                                marginTop: 4,
                            }}
                        >
                            <View
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <Entypo name="star-outlined" size={24} color="#FF7622" />
                                <Text style={{ fontWeight: "bold" }}>4.7</Text>
                            </View>

                            <View
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <FontAwesome5
                                    name="shipping-fast"
                                    size={22}
                                    color="#FF7622"
                                />
                                <Text style={{ fontWeight: "bold" }}>Free</Text>
                            </View>

                            <View
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <FontAwesome6 name="clock" size={24} color="#FF7622" />
                                <Text style={{ fontWeight: "bold" }}>20 min</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    </>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    header1: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#FC6E2A",
        fontFamily: "Sen",
    },
    header2: {
        fontSize: 14,
        fontWeight: "400",
        color: "#676767",
        fontFamily: "Sen",
    },
    appBar: {
        height: 50,
        backgroundColor: "#ffffff",
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        gap: 8,
    },
    iconCircale: {
        backgroundColor: "#ECF0F4",
        borderRadius: 50,
        width: 45,
        height: 45,
        justifyContent: "center",
        alignItems: "center",
    },
    iconBag: {
        backgroundColor: "#000",
        borderRadius: 50,
        width: 42,
        height: 43,
        justifyContent: "center",
        alignItems: "center",
    },
    SearchTextInput: {
        backgroundColor: "#F6F6F6",
        padding: 18,
        marginTop: 12,
        borderRadius: 8,
    },
});