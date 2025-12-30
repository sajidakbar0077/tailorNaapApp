import  { useEffect, useState } from 'react'
import SQLite from 'react-native-sqlite-storage';
const useDBhook = () => {
    const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
    useEffect(() => {
        const database = SQLite.openDatabase(
          {
            name: 'mydb.db',
            location: 'default',
          },
          () => {
            console.log('Database opened');
            setDb(database);
          },
          (error) => {
            console.error('Error opening database:', error);
          }
        );
      }, []);

      return {db}
}

export default useDBhook