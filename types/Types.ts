import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackType={
    Home:undefined;
    TakeNaap:{img:String | undefined | null};
    ViewNaap:{img:String | undefined | null,id:String,name:String,mobile:String};
    Edit:{id:String,name:String,mobile:String}
}

export type Props = NativeStackScreenProps<RootStackType,"TakeNaap">
