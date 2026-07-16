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
        alignItems: 'center',
        justifyContent: 'center',
        height: 120,
        width: 40
    },

    footer:{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e2c231',

        justifyContent: 'space-between',

    },

    footerButton:{
        backgroundColor: '#dfdfdf',
        padding: 20,
        fontSize: 10,
        width: 70,
        height: 70,
        marginHorizontal: 20,
        marginVertical: 6,
        //flexDirection: 'row',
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

export const calender_styles = StyleSheet.create({
   calenderContainer:{
    flex: 1,
    backgroundColor: '#804747',
   },
   
   header: {
    flex: 1,
    backgroundColor: '#53cf0bf1',
    flexDirection: 'row'
   },

   header_Arrow:{
    backgroundColor: '#f0ff69',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
   },
   
   header_Date:{
    backgroundColor: '#00ff37',
    flexDirection: 'column',
    flex:3,
    alignItems: 'center',
    justifyContent: 'center'
   },


   Grid:{
    flex: 7,
    backgroundColor: '#2600ff',
    flexDirection: 'column',
    margin: 3,
    padding: 5
   },

   GridRow:{
    flex: 1,
    backgroundColor: '#ff0808',
    flexDirection: 'row',
    paddingHorizontal: 2
   },

   GridItem:{
    flex: 1,
    margin: 2,
    //width: '13%',
    //height: '13%',
    fontSize: 20,
    color: '#f8d824',
    backgroundColor: '#dad3e0',
    justifyContent: 'flex-start',
   },

   Info:{
    flex: 5,
    backgroundColor: '#ffffff',
    flexDirection: 'column',
    padding: 5,
    gap: 5
   },

   //Does 'flex' work here for proportionally setting height?
   //aren't there classes in css that makes this easier?  

   InfoRow_Header:{
    backgroundColor: '#3effd5',
    flexDirection: 'row',
    //height: '15%',
    flex: 1,
    //margin: 4,
    paddingHorizontal: 55,
    justifyContent: 'space-between',
    alignItems: 'center',
   },

   InfoRow:{
    backgroundColor: '#303df5',
    flexDirection: 'row',
    //height: '27%',
    flex: 2,
    //margin: 4

   },
   InfoRow_Section:{
    backgroundColor: '#ffe23e',
    flexDirection: 'row',
    width: '15%',
    alignItems: 'center',
    justifyContent: 'center'
   },
   InfoRow_Description:{
    backgroundColor: '#cf7dff',
    flexDirection: 'row',
    width: '85%'
   },

   //what is the difference between alignItems and alignContent? I think alignItems is for the children of the container, and alignContent is for the container itself.

   //giving padding: and gap: to the parent is like giving margin: to its children
});