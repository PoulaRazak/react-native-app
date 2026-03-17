import { View,Text, Image} from "react-native";

export default function MealsCard({ meal }) {
    return <>
        <View key={meal.idMeal} className="flex-1 m-2 shadow-xl bg-white rounded-2xl p-2">
            <Image source={{ uri: meal.strMealThumb }} style={{ height: 100 }} className="rounded-2xl w-full" />
            <Text className="font-bold">{meal.strMeal}</Text>
            <Text className="text-[#646982]" >{meal.strCategory}</Text>
            <View className="flex flex-row items-center justify-between">
                <Text className="font-bold">{meal.idMeal}$</Text>
                <View className="bg-[#F58D1D] w-8 h-8 rounded-full p-1 ml-2 flex flex-row items-center justify-center">
                    <Text className="text-white font-bold">+</Text>
                </View>
            </View>
        </View>
    </>
}