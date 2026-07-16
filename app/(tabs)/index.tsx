import { useEffect, useState } from 'react';
import { Text, Button, FlatList, KeyboardAvoidingView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons} from "@expo/vector-icons";


import * as tdBConst from '../../components/customs/baseConstants';
import * as tdFuncts from '@/components/customs/functionality';
import * as tdStyles from '@/components/customs/Styles'
import {TudohItem} from '@/components/customs/tudohItem'
import { useRouter } from 'expo-router';


export default function index() {
    const router = useRouter();
    //expo-router version



    return (
        <View style={tdStyles.universalStyles.container}>
            <Text style={tdStyles.universalStyles.text}>INDEX</Text>
            <Button title = "Go to Pillar View" onPress={() => {router.push("/PillarViewScreen")}} />
        </View>
    );
}
