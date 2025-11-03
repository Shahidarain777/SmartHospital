import React from 'react'
import { Pressable, TouchableOpacity } from 'react-native';
import { StyleSheet, View,Text, Image ,ImageSourcePropType} from 'react-native'

interface Props{
title:string;
icon:ImageSourcePropType,
onClick():void
}


function GridItem({title,icon,onClick}:Props) {
  return (
    <TouchableOpacity onPress={onClick}>
    <View style={styles.item}>
        <Text style={styles.title}>{title}</Text>
        <Image style={styles.icon} source={icon}/>
    </View>
    </TouchableOpacity>
  )
}
const styles=StyleSheet.create({

    item:{
    width: 140,
    height: 140,
    margin: 10,
    backgroundColor: '#fff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5BA3D9', 
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6, // for Android
    },
    title:{
        fontSize:18,
        fontWeight:600,
        color:'#5BA3D9',
        textAlign:'center'
    },
     icon: {
        width: 60,
        height: 60,
    },
})
export default GridItem