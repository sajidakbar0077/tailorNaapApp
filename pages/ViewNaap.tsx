/* eslint-disable react-native/no-inline-styles */
import {Text, Image, TouchableOpacity, View, Dimensions} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from '../styles/Style';
import useDBhook from '../hooks/useDBhook';
import {useNavigation} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackType } from '../types/Types';
import ReactNativeZoomableView  from "@dudigital/react-native-zoomable-view/src/ReactNativeZoomableView"
const ViewNaap = ({route}: any) => {
  const {img, id, name, mobile} = route.params;

  const {db} = useDBhook();
const navigate = useNavigation<NativeStackNavigationProp<RootStackType>>()
  const deleteNaap = () => {
    db?.transaction(tx => {
      tx.executeSql(
        'DELETE FROM Users WHERE ID = ?', // Use a placeholder
        [id], // Pass the search term with wildcards as an array element
        (tx, results) => {
          navigate.navigate('Home');
        },
        (tx, error) => {
          console.error('Error executing search query', error);
        },
      );
    });
  };
  return (
    <SafeAreaView style={[styles.wrapper,{backgroundColor:"black"}]}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <View>
          <Text style={{color:"white"}}>{name}</Text>
          <Text style={{color:"white"}}>{mobile}</Text>
        </View>
        <View style={{display: 'flex', flexDirection: 'row', gap: 5}}>
          <TouchableOpacity
            style={[styles.secondaryBtn, {backgroundColor: 'blue'}]}
            onPress={()=>navigate.navigate('Edit',{id,name,mobile})}
            >
            <Text style={{color: 'white'}}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.secondaryBtn, {backgroundColor: 'red'}]}
            onPress={deleteNaap}>
            <Text style={{color: 'white'}}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
     <View style={{position:"relative",padding:30,overflow:"hidden",height:Dimensions.get("window").height-100}}>
     <ReactNativeZoomableView 
         maxZoom={1.5}
         minZoom={1}
         zoomStep={0.5}
         initialZoom={1}
         bindToBorders={true}
         captureEvent={true}
      >
      <Image source={{uri: img}} style={{height: 600}} resizeMode="contain" />
      </ReactNativeZoomableView>
     </View>
    </SafeAreaView>
  );
};

export default ViewNaap;
