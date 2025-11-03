import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import GradientBackground from '../components/GradientBackground';
import GridItem from '../components/GridItem';
import BackButton from '../components/Buttons/BackButton';
import { subjectsData } from '../util/subjectsData';

const SelectSubject = ({route}:any) => {
//   const user = useSelector((state: RootState) => state.auth.user);

 const  { className }  =  route.params; // e.g. 
 console.log(className)
  // Find the matching class object
  const selectedClass = subjectsData.find(c => c.class === className);

  // Map subjects to your grid item format
  const features = selectedClass
    ? selectedClass.subjects.map((subject, index) => ({
        id: index + 1,
        title: subject,
        icon: require('../assets/icons/virtual-class.png'),
      }))
    : [];


const onClickHandle=(id:number)=>{
  console.log(id)
}
  return (
    <GradientBackground>
       <View style={{top: 40,  flexDirection:'row',padding:10 }}>
      <BackButton style={{}}/>
      <Text style={{textAlign: 'center',textAlignVertical:'center', fontSize: 20 ,paddingLeft:10,fontWeight:600,color:'white'}}>
        Select Class for videos
      </Text>
    </View>
    <View style={styles.container}>
         
    
    {/* <Text style={styles.title}>Select Your Class</Text> */}
    <FlatList
      data={features}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <GridItem onClick={() => onClickHandle(item.id)} title={item.title} icon={item.icon} />
      )}
     />
    </View>
    </GradientBackground>
  );
};

export default SelectSubject;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color:'white'
  },
});
