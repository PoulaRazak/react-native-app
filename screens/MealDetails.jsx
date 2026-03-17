import { View, Image, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function MealsDetails() {
  // const { id } = useLocalSearchParams();
  //   const [meal, setMeal] = useState(null);

  //   useEffect(() => {
  //       axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
  //           .then(res => setMeal(res.data.meals[0]));
  //   }, [id]);

  return (
    <>
      <View className="flex flex-col">
        <View className="flex flex-row items-center gap-4 px-4 py-2">
          <View className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ECF0F4]">
            <Ionicons name="chevron-back" size={24} color="black" />
          </View>
          <Text className="text-xl font-bold">Details</Text>
        </View>
        <Image
          source={require('../assets/images/food.jpg')}
          style={{ width: '100%', height: 160, borderRadius: 24, margin: 16 }}
        />
        <View className="flex items-start justify-center px-4">
          <Text className="rounded-3xl border border-[#E9E9E9] p-4 text-[#181C2E]">
            Uttora Coffe House
          </Text>
        </View>
        <Text className="p-4 text-2xl font-bold text-[#181C2E]">Hello Meal</Text>
        <Text className="px-4 text-[#A0A5BA]">
          Prosciutto e funghi is a pizza variety that is topped with tomato sauce.
        </Text>
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 30,
            padding: 10,
          }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}>
            <Entypo name="star-outlined" size={24} color="#FF7622" />
            <Text style={{ fontWeight: 'bold' }}>4.7</Text>
          </View>

          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}>
            <FontAwesome5 name="shipping-fast" size={22} color="#FF7622" />
            <Text style={{ fontWeight: 'bold' }}>Free</Text>
          </View>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}>
            <FontAwesome6 name="clock" size={24} color="#FF7622" />
            <Text style={{ fontWeight: 'bold' }}>20 min</Text>
          </View>
        </View>
        <View className="flex flex-row items-center gap-2 p-4">
          <Text className="font-bold text-[#32343E]">SIZE :</Text>
          <View className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F5FA] p-3">
            <Text className="font-bold">10</Text>
          </View>
          <View className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F58D1D] p-3">
            <Text className="font-bold text-white">12</Text>
          </View>
          <View className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F5FA] p-3">
            <Text className="font-bold">14</Text>
          </View>
        </View>
        <Text className="px-4 text-lg font-bold text-[#32343E]">INGREDIENTS</Text>
        <View className="flex flex-row items-center gap-4 p-4">
          <View className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFEBE4] p-3">
            <FontAwesome5 name="pepper-hot" size={18} color="#FB6D3A" />
          </View>
          <View className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFEBE4] p-3">
            <MaterialCommunityIcons name="food-drumstick-outline" size={18} color="#FB6D3A" />
          </View>
          <View className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFEBE4] p-3">
            <FontAwesome5 name="pepper-hot" size={18} color="#FB6D3A" />
          </View>
        </View>
        <View className=" bg-[#F0F5FA] h-full border-t border-[#E9E9E9]">
          <View className='flex flex-row items-center justify-between px-10 py-4'>
            <Text className='font-bold text-2xl'>$32</Text>
            <View className="flex flex-row items-center gap-4 px-4 py-3 bg-[#121223] rounded-full">
              <View className='bg-gray-600 rounded-full  w-7 h-7 flex items-center justify-center'><Text className='text-white font-bold'>+</Text></View>
              <Text className='text-white font-bold'>2</Text>
              <View className='bg-gray-600 rounded-full w-7 h-7 flex items-center justify-center'><Text className='text-white font-bold'>-</Text></View>
            </View>
          </View>
          <TouchableOpacity style={{ backgroundColor: '#FF7622', borderRadius: 10, padding: 16, marginHorizontal: 20, marginVertical: 6 }}>
            <Text style={{ color: 'white', textAlign: 'center', fontSize: 16, fontWeight: 'bold' }}>ADD TO CART</Text>
          </TouchableOpacity>
        </View>
      </View>

    </>
  );
}
