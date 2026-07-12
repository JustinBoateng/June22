import { Platform, StyleSheet } from "react-native"

export const universalStyles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: '#b87a7a',
        alignItems: 'center',
        justifyContent: 'center'
    },
 
    text:{
        fontSize: 16,
        color: "#333"
    }
});


export const Pillar_Styles = StyleSheet.create({

    container: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: '#b87a7a',
    },        

    header: {
        alignItems: 'center',
        gap: 20,
        marginBottom: 10,
        paddingHorizontal: 16,
        paddingVertical: Platform.OS === 'ios' ? 16 : 8,
        backgroundColor: '#E59585',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    Pillar_DateInfo: {
        flexDirection: 'column',
        backgroundColor: "#f0ff69",       
        height: 60,
        width: '30%',

        alignItems: 'center',
        justifyContent: 'center'
        //flex: 1

    },

    Pillar_DateText:{
        color: '#2151D1',
        backgroundColor:'#FFF',
        position: 'absolute'
    },
    Pillar_WeeklyGoal:{
        //flex: 1,
        height: 60,
        //width: 60,
        width: '65%',
        backgroundColor: "#429",     
        
        alignItems: 'center',
        justifyContent: 'center'

    },

    midRow:{
        backgroundColor: '#412727',
        alignItems: 'center',
        gap: 2,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: Platform.OS === 'ios' ? 16 : 8,
    },

    arrowButton:{
        backgroundColor: '#e2c231',
    },

    footer:{
        flexDirection: 'row',
        alignItems: 'center'
    }

})

export const tudoh_styles = StyleSheet.create({

    tudohList:{
        backgroundColor: '#000',
    },

    tudoh_Container:{
        flexDirection: 'row',
        justifyContent: 'space-between',

        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 20
    },

    tudoh_InfoContainer:{
        flexDirection: "row",
        gap: 10,
        alignItems: "center"
    },

    tudohText:{
        fontSize: 16,
        color: "#333"
    },

    newTudohButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',

        backgroundColor: '#a5a',
        padding: 16,
        borderRadius: 10,
        marginBottom: 20        
    },

    newTudohButtonText:{
        fontSize: 16,
        color: "#333"
    },


});
