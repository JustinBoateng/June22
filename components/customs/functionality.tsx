import { tudohType, TudohPillar_SaveData } from "./baseConstants"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Keyboard } from "react-native";



export const addTudoh = async (
    text: string,
    tudohPillar: tudohType[],
    setTudohPillar: (pillar: tudohType[]) => void,
    setCurrTudohText: (text: string) => void
) => {
    try{
        const newTudoh = {
            id: Math.random(),
            title: text,
            isDone: false
        };
        const newPillar = [newTudoh, ...tudohPillar];
        setTudohPillar(newPillar);
        setCurrTudohText('');
        await AsyncStorage.setItem(TudohPillar_SaveData, JSON.stringify(newPillar));
        Keyboard.dismiss();
    } catch (error){
        console.log(error);
    }

}

export const deleteTudoh = async (
    id: number,
    tudohPillar: tudohType[],
    setTudohPillar: (pillar: tudohType[]) => void
) => {
    try{
        const newTudoh = tudohPillar.filter((t) => t.id !== id);
        await AsyncStorage.setItem(TudohPillar_SaveData, JSON.stringify(newTudoh));
        setTudohPillar(newTudoh);
    } catch (error){
        console.log(error);
    }
}

export const handleDone = async (
    id: number,
    tudohPillar: tudohType[],
    setTudohPillar: (pillar: tudohType[]) => void
) => {
    try{
        const checkedPillar = tudohPillar.map((t) => {
            if(t.id === id) return { ...t, isDone: !t.isDone };
            return t;
        });
        await AsyncStorage.setItem(TudohPillar_SaveData, JSON.stringify(checkedPillar));
        setTudohPillar(checkedPillar);
    } catch (error){ console.log(error); }

}

export const getTudohs = async (setTudohPillar: (pillar: tudohType[]) => void) => {
    try{
        const currPillar = await AsyncStorage.getItem(TudohPillar_SaveData);

        if ( currPillar !== null ){
            setTudohPillar(JSON.parse(currPillar));
        }
    } catch(error){
        console.log(error);
    }
}