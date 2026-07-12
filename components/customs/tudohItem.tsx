
//import {deleteTudoh, handleDone } from "@/components/customs/functionality"
import {tudohType} from "@/components/customs/baseConstants"
import { Text, View, TouchableOpacity } from "react-native";
import { Checkbox } from "expo-checkbox";
import * as tdSty from "@/components/customs/Styles"
import { Ionicons } from "@expo/vector-icons";

export const TudohItem = ( {
    tudoh, 
    deleteTudoh, 
    handleDone
} : {
    tudoh: tudohType,
    deleteTudoh: (id: number) => void,
    handleDone: (id: number) => void
} ) => (
    <View style = {tdSty.tudoh_styles.tudoh_Container}>
        <View style = {tdSty.tudoh_styles.tudoh_InfoContainer}>
            <Checkbox
                value = {tudoh.isDone}
                onValueChange = {() => handleDone(tudoh.id)}
                color={tudoh.isDone ? '#4630EB' : undefined}
            />
            <Text style = {
                [tdSty.tudoh_styles.tudohText, 
                tudoh.isDone && {textDecorationLine: 'line-through'}
            ]}>
            {tudoh.title}
            </Text>
        </View>

        <TouchableOpacity 
            onPress = {() => {deleteTudoh(tudoh.id); alert("Deleted: " + tudoh.id);}}
        >
            <Ionicons name = "trash" size = {24} color = {'#B0B'}/>
        </TouchableOpacity>
    </View>
);