import {View, Text}   from 'react-native';
import {useEffect, useState} from 'react';
import * as tdStyles from '@/components/customs/Styles'
import Slider from "@react-native-community/slider"


export default function Settings(){

    const [sliderState_1, setSliderState_1] = useState<number>(0);
    const [sliderState_2, setSliderState_2] = useState<number>(0);

    return (
        <View style={{flex: 1,
        padding: 20,
        backgroundColor: '#b87a7a'
        //alignItems: 'center',
        //justifyContent: 'center'
        }}>
            <Text style={[tdStyles.universalStyles.text, { backgroundColor: '#999'}]}> SETTINGS </Text>
            {/*<Text style={[tdStyles.universalStyles.text, {justifyContent: "flex-start", backgroundColor: '#FFF'}]}> SETTINGS </Text>*/}
            
            
            <View style={{flexDirection: 'row', alignItems:"center", marginVertical: 7, backgroundColor: "#0F0", padding: 5}}>
                <Text style={[tdStyles.universalStyles.text, {flex: 1}]}>Option 1</Text>
                <Text style={[tdStyles.universalStyles.text, {flex: 1}]}>{sliderState_1.toString().slice(0,4)}</Text>
                
                <Slider
                style={{height: 40, flex: 3, backgroundColor: "#345"}}
                minimumValue={0}
                maximumValue={1}
                minimumTrackTintColor='#FFF'
                maximumTrackTintColor='#000'
                value={sliderState_1}
                onValueChange={(value) => {setSliderState_1(value)}}
                /> 
            </View>
            

            <View style={{flexDirection: 'row', alignItems:"center", marginVertical: 7, backgroundColor: "#0F0", padding: 5}}>
                <Text style={[tdStyles.universalStyles.text, {flex: 1}]}>Option 2</Text>
                <Text style={[tdStyles.universalStyles.text, {flex: 1}]}>{sliderState_2.toString().slice(0,4)}</Text>
                
                <Slider
                style={{height: 40, flex: 3, backgroundColor: "#345"}}
                minimumValue={0}
                maximumValue={1}
                minimumTrackTintColor='#FFF'
                maximumTrackTintColor='#000'
                value={sliderState_2}
                onValueChange={(value) => {setSliderState_2(value)}}
                />   
            </View>
        </View>
    );
}