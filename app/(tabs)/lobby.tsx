import {View, Text}   from 'react-native';
import * as tdStyles from '@/components/customs/Styles'

export default  function Lobby(){
    return (
        <View style={tdStyles.universalStyles.container}>
            <Text style={tdStyles.universalStyles.text}>Lobby</Text>
        </View>
    );
}
