import {View, Text}   from 'react-native';
import * as tdStyles from '@/components/customs/Styles'

import {Button} from "react-native"
//import { useNavigation } from '@/.expo/types/router';
import { useRouter } from 'expo-router';
//import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator} from '@react-navigation/native-stack';

export default function TestSite(){
    //const navigation = useNavigation();    
    //Hooks Version

    const router = useRouter();
    //expo-router version



    return (
        <View style={tdStyles.universalStyles.container}>
            <Text style={tdStyles.universalStyles.text}>Test Site</Text>
            <Button title = "Go to Pillar View" onPress={() => {router.push("/PillarViewScreen")}} />
        </View>
    );
}