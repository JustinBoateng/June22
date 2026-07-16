import { useEffect, useState } from 'react';
import { FlatList, KeyboardAvoidingView, TouchableOpacity, View, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons} from "@expo/vector-icons";


import * as tdBConst from '@/components/customs/baseConstants';
import * as tdFuncts from '@/components/customs/functionality';
import * as tdStyles from '@/components/customs/Styles'
import {TudohItem} from '@/components/customs/tudohItem'

export default function PillarViewScreen() {
  const [tudohPillar, setTudohPillar] = useState(tdBConst.defaultTudohPillar);

  useEffect(() => {
    tdFuncts.getTudohs(setTudohPillar);
  }, []);

  return (
    <SafeAreaView style = {tdStyles.Pillar_Styles.container}>
      {/*Header*/}
      <View style = {tdStyles.Pillar_Styles.header}>
      
        <View style = {tdStyles.Pillar_Styles.Pillar_DateInfo}>        
            <TouchableOpacity onPress={() => {alert('Date Button')}}>
              <Ionicons name = "menu" size = {24} color = {'#880'}/>
            </TouchableOpacity>
        </View>
    
        <View style = {tdStyles.Pillar_Styles.Pillar_WeeklyGoal}>
          <TouchableOpacity onPress={() => {alert('Weekly Goal Button')}}>
            <Ionicons name = "magnet" size = {24} color = {'#808'}/>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => {alert('Main Task Button')}}>
            <Ionicons name = "megaphone" size = {24} color = {'#088'}/>
          </TouchableOpacity>
        </View>

      </View>

      {/*Mid Row*/}
      <View style = {tdStyles.Pillar_Styles.midRow}>
        {/*Left Button*/}
        <View style = {tdStyles.Pillar_Styles.arrowButton}>
          <TouchableOpacity onPress={() => {alert('Left Button')}}>
            <Ionicons name = "arrow-back" size = {24} color = {'#808'}/>
          </TouchableOpacity>
        </View>
        {/*Tudoh List*/}
        <FlatList
          data = {tudohPillar}
          keyExtractor = {(item) => item.id.toString()}
          renderItem = {
            ({item}) =>
              <TudohItem
                tudoh = {item}
                deleteTudoh = {(id) => tdFuncts.deleteTudoh(id, tudohPillar, setTudohPillar)}
                handleDone = {(id) => tdFuncts.handleDone(id, tudohPillar, setTudohPillar)}
              />
          }
          style = {tdStyles.tudoh_styles.tudohList}
        />
          
        {/*Right Button*/}
        <View style = {tdStyles.Pillar_Styles.arrowButton}>
          <TouchableOpacity onPress={() => {alert('Center Button')}}>
            <Ionicons name = "arrow-forward" size = {24} color = {'#808'}/>
          </TouchableOpacity>
        </View>        
      </View>

      {/*Footer*/}
      <KeyboardAvoidingView 
        style={tdStyles.Pillar_Styles.footer}
        behavior='padding'
        keyboardVerticalOffset={10}>
        
        <Pressable onPress  = {() => alert('Button 1')}>
          <Text style = {tdStyles.Pillar_Styles.footerButton}>Done Tudohs</Text>
        </Pressable>

        <Pressable onPress  = {() => alert('Button 2')}>
          <Text style = {tdStyles.Pillar_Styles.footerButton}>Add Tudoh</Text>
        </Pressable>

        <Pressable onPress  = {() => alert('Button 3')}>
          <Text style = {tdStyles.Pillar_Styles.footerButton}>Saved Tudohs</Text>
        </Pressable>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}
