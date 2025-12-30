/* eslint-disable react-native/no-inline-styles */
/* eslint-disable no-trailing-spaces */
import React, {useEffect, useState, useRef, useCallback} from 'react';
import {
  Button,
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Alert
} from 'react-native';
import {launchCamera} from 'react-native-image-picker';
import RNFS from 'react-native-fs';
import {styles} from '../styles/Style';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {RootStackType} from '../types/Types';
import {NativeStackNavigationProp} from 'react-native-screens/lib/typescript/native-stack/types';
import useDBhook from '../hooks/useDBhook';

const Home: React.FC = () => {
  const [data, setData] = useState<
    Array<{id: string; name: string; mobile: string; imageUri: string}>
  >([]);
  const [searchData, setSearchData] = useState<
    Array<{id: string; name: string; mobile: string; imageUri: string}>
  >([]);
  const [search, setSearch] = useState('');
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const navigate = useNavigation<NativeStackNavigationProp<RootStackType>>();
  const {db} = useDBhook();
  const [modalVisible, setModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const openCamera = async () => {
    await launchCamera({mediaType: 'photo'}, resp => {
      if (!resp.didCancel && resp.assets) {
        let uriImage = resp.assets[0].uri;
        if (uriImage) {
          navigate.navigate('TakeNaap', {img: uriImage});
        }
      }
    });
  };

  useEffect(() => {
    if (searchTimeout.current) {
      clearTimeout(searchTimeout.current);
    }

    searchTimeout.current = setTimeout(() => {
      searchCustomer();
    }, 300); // 300ms debounce time
  }, [search]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [db]),
  );

  const loadData = () => {
    db?.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM Users', // Retrieve all records
        [],
        (tx, results) => {
          const rows = results.rows;
          let tempData = [];
          for (let i = 0; i < rows.length; i++) {
            const row = rows.item(i);

            tempData.push({
              id: row.ID,
              name: row.Name,
              mobile: row.Mobile,
              imageUri: row.ImageUri,
            });
          }
          setData(tempData);
        },
      );
    });
  };

  const searchCustomer = () => {
    db?.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM Users WHERE name LIKE ? OR mobile LIKE ?', // Use a placeholder
        [`%${search}%`, `%${search}%`], // Pass the search term with wildcards as an array element
        (tx, results) => {
          const rows = results.rows;
          let tempData = [];
          for (let i = 0; i < rows.length; i++) {
            const row = rows.item(i);
            tempData.push({
              id: row.ID,
              name: row.Name,
              mobile: row.Mobile,
              imageUri: row.ImageUri,
            });
          }
          setSearchData(tempData);
        },
        (tx, error) => {
          console.error('Error executing search query', error);
        },
      );
    });
  };

  const ViewNaap = (img: String, id: String, name: String, mobile: String) => {
    const viewNaapObj = {img, id, name, mobile};
    navigate.navigate('ViewNaap', viewNaapObj);
  };

  const backupData = async () => {
    setIsLoading(true)
    try {
      RNFS.readFile('/data/data/com.naap/databases/mydb.db', 'base64').then(
        value =>
          RNFS.getAllExternalFilesDirs()
            .then(path => {
              RNFS.writeFile(path + '/' + 'mydb.db', value, 'base64');
              console.log(path);
            })
            .then(() => {
              setIsLoading(false)
              setModalVisible(false)
              Alert.alert("Data is Backup successfully")

            }),
            
      );
    } catch (e) {
      console.log('cannot backup data' + e);
      Alert.alert("Cannot Backup Data")
    }
  };

  const resetData = async () => {
    setIsLoading(true)
    try {
      const externalPaths = await RNFS.getAllExternalFilesDirs();
      const externalDbPath = externalPaths[0] + '/mydb.db';
      const dbData = await RNFS.readFile(externalDbPath, 'base64');
      await RNFS.writeFile(
        '/data/data/com.naap/databases/mydb.db',
        dbData,
        'base64',
      );

      console.log('Database restored successfully');
      setIsLoading(false)
      setModalVisible(false)
      Alert.alert("Data is reset successfully")
      navigate.navigate('Home');
    } catch (e) {
      console.log('Cannot restore data: ' + e);
      Alert.alert("Cannot Reset Data")
    }
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      <Modal
        animationType="slide" // Can be 'slide', 'fade', or 'none'
        transparent={true} // Allows the modal background to be transparent
        visible={modalVisible} // Control the visibility of the modal
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBg}>
          <View style={styles.modalBody}>
            {

         isLoading?<ActivityIndicator size="large" color="#0000ff" />:
           <View>
           <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Text style={{fontSize: 15, fontWeight: '500'}}>
                Backup And Reset Database
              </Text>
              <TouchableOpacity
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 30,
                  height: 30,
                  borderRadius: 100,
                  backgroundColor: 'black',
                }}
                onPress={() => setModalVisible(false)}>
                <Text
                  style={{
                    fontSize: 18,
                    color: 'white',
                    fontWeight: '500',
                    marginTop: -5,
                  }}>
                  x
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: 30,
              }}>
              <TouchableOpacity style={[styles.mainBtn, {width: 120}]}>
                <Text style={{color: 'white'}} onPress={backupData}>Backup</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.mainBtn,
                  {width: 120, backgroundColor: 'green'},
                ]} onPress={resetData}>
                <Text style={{color: 'white'}}>Reset</Text>
              </TouchableOpacity>
            </View>
           </View>
              }
          </View>
        </View>
      </Modal>

      <View style={{display: 'flex', gap: 5, flexDirection: 'row'}}>
        <View style={[styles.inputBox, styles.searchBox]}>
          <TextInput
            placeholder="Search Customer.."
            onChangeText={e => setSearch(e)}
          />
        </View>
        <TouchableOpacity
          style={styles.backupBtn}
          onPress={() => setModalVisible(true)}>
          <Text style={{color: 'white'}}> Backup & Reset</Text>
        </TouchableOpacity>
      </View>
      {search.length > 0 ? (
        <FlatList
          data={searchData}
          numColumns={3}
          columnWrapperStyle={{justifyContent: 'space-between'}}
          renderItem={({item}) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                ViewNaap(item.imageUri, item.id, item.name, item.mobile)
              }>
              <Text style={{fontSize: 18, color: 'black'}}>{item.name}</Text>
              <Text style={{fontSize: 18, color: 'black'}}>{item.mobile}</Text>
              <Image
                source={{uri: item.imageUri}}
                style={{height: 150}}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        />
      ) : (
        <FlatList
          data={data}
          numColumns={3}
          columnWrapperStyle={{justifyContent: 'space-between'}}
          renderItem={({item}) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                ViewNaap(item.imageUri, item.id, item.name, item.mobile)
              }>
              <Text style={{fontSize: 18, color: 'black'}}>{item.name}</Text>
              <Text style={{fontSize: 18, color: 'black'}}>{item.mobile}</Text>
              <Image
                source={{uri: item.imageUri}}
                style={{height: 150}}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity style={styles.cameraBg} onPress={openCamera}>
        <Image source={require('../images/camera.png')} style={styles.camera} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Home;
