import { View, TextInput, StyleSheet, Text, FlatList, ScrollView, Image, StatusBar, ActivityIndicator } from "react-native";
import axios from "axios";
import { useState, useEffect } from "react";
import MealsCard from "../components/mealCard";
// import { useRouter } from "expo-router";


export default function Meals() {

    // const router = useRouter();
    const [meals, setMeals] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    async function getMeals() {
        try {
            setLoading(true);
            const response = await axios.get(
                `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
            );

            setMeals(response.data.meals || []);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getMeals();
    }, [search]);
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
            <StatusBar barStyle="dark-content" backgroundColor="white" />
            <TextInput
                style={[styles.SearchTextInput, { padding: 16 }]}
                placeholder="Search pizza, burger, etc"
                onChangeText={(text) => setSearch(text)}
                value={search}
            />
            {/* {meals.map((meal) =>
                   <MealsCard key={meal.idMeal} meal={meal}/>
                    )} */}

            {loading ? (
                <ActivityIndicator size="large" color="#F58D1D" style={{ flex: 1, justifyContent: 'center' }} />
            ) : meals.length === 0 && search !== "" ? (
                <Text style={{ textAlign: 'center', fontSize: 18, marginTop: 20 }}>No meal with this name</Text>
            ) : (
                <FlatList
                    style={{ marginTop: 10 }}
                    data={meals}
                    renderItem={({ item }) => { return <MealsCard meal={item} /> }}
                    keyExtractor={(item) => item.idMeal}
                    onEndReached={() => { }}
                    numColumns={2}
                />
            )}
        </View>
    </>
}


const styles = StyleSheet.create({
    SearchTextInput: {
        backgroundColor: "#F2F2F2",
        borderRadius: 12,
        fontSize: 16,
        fontWeight: "400",
        color: "#000000",
    },
});
