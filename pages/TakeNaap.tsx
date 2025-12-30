import {
  View,
  SafeAreaView,
  TextInput,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import React, {  useState } from 'react';
import {styles} from '../styles/Style';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from 'react-native-screens/lib/typescript/native-stack/types';
import {RootStackType} from '../types/Types';
import useDBhook from '../hooks/useDBhook';

const TakeNaap = ({route}: any) => {
  const img = route.params.img;

  const naviagate = useNavigation<NativeStackNavigationProp<RootStackType>>();
 const {db} = useDBhook()
  const [name, setName] = useState<string>('');
  const [mobile, setMobile] = useState<string>('');

  const saveData = () => {
    if (!name || !mobile || !img) {
      Alert.alert('Error', 'Please fill all the fields and take an image.');
      return;
    }

    db?.transaction((tx) => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS Users (ID INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, Mobile TEXT, ImageUri TEXT);'
      );
      tx.executeSql(
        'INSERT INTO Users (Name, Mobile, ImageUri) VALUES (?, ?, ?);',
        [name, mobile, img]
      );
    });

    Alert.alert('Success', 'Data Saved');
  };
  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={[styles.inputBox, {marginBottom: 10}]}>
        <TextInput placeholder="Customer Name..." onChangeText={(e)=>setName(e)}/>
      </View>
      <View style={styles.inputBox}>
        <TextInput placeholder="Mobile Number..." keyboardType="numeric" onChangeText={(e)=>setMobile(e)}/>
      </View>
      <Image source={{uri: img}} style={styles.naapImage}/>
      <View style={styles.groupBtn}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            naviagate.navigate('Home');
          }}>
          <Image
            source={require('../images/back.png')}
            style={{width: 20, height: 20}}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.mainBtn} onPress={saveData}>
          <Text style={{textAlign: 'center', color: 'white'}}>Add Naap</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default TakeNaap;
