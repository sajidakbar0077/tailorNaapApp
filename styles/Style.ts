import { Dimensions, StyleSheet } from "react-native";
const dheight = Dimensions.get("window").height
const dwidth = Dimensions.get("window").width
const mainColor ="#0B2F9F"
export const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      justifyContent: 'center',
    },
    image: {
      width: 100,
      height: 100,
      marginTop: 20,
    },
    input: {
      height: 40,
      borderColor: 'gray',
      borderWidth: 1,
      marginBottom: 10,
      paddingHorizontal: 8,
   
    },
    wrapper:{
        height:dheight,
        padding:5
    },
    cameraBg:{
        width:90,
        height:90,
        borderRadius:30,
        backgroundColor:mainColor,
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        position:"absolute",
        bottom:40,
        left:"50%",
        transform:[{translateX:-45}]
        
    },
    camera:{
        width:50,
        height:50
    },
    inputBox:{
        borderWidth:2,
        borderColor:mainColor,
        borderRadius:10,
        paddingTop:0,paddingBottom:0,paddingLeft:7,paddingRight:7
    },
    backBtn:{
        backgroundColor:mainColor,
        width:40,
        height:40,
        borderRadius:100,
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
    },
    groupBtn:{
        display:"flex",
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        position:"absolute",
        bottom:40,
        left:5,
        gap:20
    },
    mainBtn:{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:mainColor,
        padding:10,
        width:"70%",
        borderRadius:10,
        height:50,
        marginLeft:"auto",
    },
    naapImage:{
        marginTop:10,
        height:450
    },
    card:{
        borderWidth:2,
        borderColor:mainColor,
        borderRadius:10,
        padding:5,
        marginTop:10
    },
    secondaryBtn:{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        width:70
    },
    backupBtn:{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        width:70,
        backgroundColor:mainColor,
        padding:5,
        borderRadius:10
    },
    searchBox:{
        width:dwidth - 90
    },
    modalBg:{
        backgroundColor:"#242526a8",
        flex:1,
        alignItems:"center",
        justifyContent:"center"
    },
    modalBody:{
        backgroundColor:"white",
        borderRadius:10,
        margin:20,
        padding:20,
        width:"80%"
    }
  });