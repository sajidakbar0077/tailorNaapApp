import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import React, { useState } from 'react';
import { styles } from '../styles/Style';
import { SafeAreaView } from 'react-native-safe-area-context';
import useDBhook from '../hooks/useDBhook';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackType } from '../types/Types';

const Edit = ({route}:any) => {
    const {db} = useDBhook();
    const navigate = useNavigation<NativeStackNavigationProp<RootStackType>>()
    const {id,name,mobile} = route.params
    const [uName,setName] = useState(name)
    const [uMobile,setMobile] = useState(mobile)
    const updateCustomer =()=>{
        db?.transaction(tx => {
            tx.executeSql(
              'UPDATE Users SET Name = ?, Mobile = ? WHERE ID = ?', // Use a placeholder
              [uName,uMobile,id], // Pass the search term with wildcards as an array element
              (tx, results) => {
                navigate.navigate('Home');
              },
              (tx, error) => {
                console.error('Error executing update query', error);
              },
            );
          });
    }
  return (
    <SafeAreaView style={{padding:10}}>
      <View style={[styles.inputBox,{marginVertical:5}]}>
        <TextInput
          placeholder="Change Customer Name.."
          value={uName}
          onChangeText={e => setName(e)}
        />
      </View>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Change Customer Number.."
          value={uMobile}
          keyboardType='numeric'
          onChangeText={e => setMobile(e)}
        />
      </View>

      <TouchableOpacity style={[styles.mainBtn,{marginRight:"auto",marginTop:10}]} onPress={updateCustomer}>
        <Text style={{color:"white"}}>Update</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Edit;
