import {View, Text, KeyboardAvoidingView, Pressable}   from 'react-native';
import * as tdStyles from '@/components/customs/Styles'
import {Button} from "react-native"
import { calender_styles } from '@/components/customs/Styles';
import { universalStyles } from '@/components/customs/Styles';

import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import{ Ionicons} from "@expo/vector-icons";

const DateBoxRow = () => {
    return (
    <View style = {calender_styles.GridRow}>
        <Pressable style = {calender_styles.GridItem} onPress={() => alert("Sunday")}> 
            <Text style={universalStyles.text}>1</Text>
        </Pressable>
        <Pressable style = {calender_styles.GridItem} onPress={() => alert("Monday")}> 
            <Text style={universalStyles.text}>2</Text>
        </Pressable>
        <Pressable style = {calender_styles.GridItem} onPress={() => alert("Tuesday")}> 
            <Text style={universalStyles.text}>3</Text>
        </Pressable>
        <Pressable style = {calender_styles.GridItem} onPress={() => alert("Wednesday")}> 
            <Text style={universalStyles.text}>4</Text>
        </Pressable>
        <Pressable style = {calender_styles.GridItem} onPress={() => alert("Thursday")}> 
            <Text style={universalStyles.text}>5</Text>
        </Pressable>
        <Pressable style = {calender_styles.GridItem} onPress={() => alert("Friday")}> 
            <Text style={universalStyles.text}>6</Text>
        </Pressable>
        <Pressable style = {calender_styles.GridItem} onPress={() => alert("Saturday")}> 
            <Text style={universalStyles.text}>7</Text>
        </Pressable>                    
    </View>
    );
};

const InfoRow = ( {TimeOfDay} : {TimeOfDay : string}) => {
    return (
        <View style = {calender_styles.InfoRow}>
            <View style = {calender_styles.InfoRow_Section}> 
                <Text style={universalStyles.text}> {TimeOfDay} </Text>
            </View>
            <Pressable style = {calender_styles.InfoRow_Description}></Pressable>
        </View>
    );
};

export default function Calendar(){

    const router = useRouter();

    return (
        <SafeAreaView style={calender_styles.calenderContainer}>
            {/*<Text style={tdStyles.universalStyles.text}>Calendar</Text>
            <Button title = "Go to Pillar View" onPress={() => {router.push("/PillarViewScreen")}} /> */}
            
            {/*Header*/}
            <View 
            style = {calender_styles.header}>
                <Pressable style={calender_styles.header_Arrow}>
                    <Ionicons name = "arrow-back" size = {24} color = {'#808'}/>
                </Pressable>
                <Pressable style={calender_styles.header_Date}>
                    <Text style={universalStyles.text}>October</Text>
                    <Text style={universalStyles.text}>2023</Text>
                </Pressable>
                <Pressable style={calender_styles.header_Arrow}>
                    <Ionicons name = "arrow-forward" size = {24} color = {'#808'}/>
                </Pressable>
            </View>


            {/*Calender*/}
            <View 
            style = {calender_styles.Grid}>
                <DateBoxRow />
                <DateBoxRow />
                <DateBoxRow />
                <DateBoxRow />
                <DateBoxRow />
                <DateBoxRow />
                <DateBoxRow />
            </View>


            {/*Footer*/}
            <KeyboardAvoidingView 
            style = {calender_styles.Info} 
            behavior = "padding" 
            keyboardVerticalOffset={10}>
                <View style = {calender_styles.Info}>
                    <View style={calender_styles.InfoRow_Header}>
                        <Text style={universalStyles.text}>October</Text>
                        <Text style={universalStyles.text}>23</Text>
                        <Text style={universalStyles.text}>2026</Text>
                    </View>

                    <InfoRow TimeOfDay="Morn"/>
                    <InfoRow TimeOfDay="Noon"/>
                    <InfoRow TimeOfDay="Eve"/>
                </View>
            </KeyboardAvoidingView>    

        </SafeAreaView>
    );
}
