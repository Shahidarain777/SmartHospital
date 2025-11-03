import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import GradientBackground from '../components/GradientBackground';
import GridItem from '../components/GridItem';
import BackButton from '../components/Buttons/BackButton';
import { subjectsData } from '../util/subjectsData';

const SelectClass = ({navigation}:any) => {
//   const user = useSelector((state: RootState) => state.auth.user);


  const classes = subjectsData.map((item) => item.class);

  // Convert to features format for GridItem
  const features = classes.map((className, index) => ({
    id: index + 1,
    title: `Class ${className}`,
    icon: require('../assets/icons/virtual-class.png'),
  }));


   const onClickHandle = (selectedClass: string) => {
    console.log(selectedClass)
    navigation.navigate('SelectSubject', { className: selectedClass.split(' ')[1] });
  };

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
        <GridItem onClick={() => onClickHandle(item.title)} title={item.title} icon={item.icon} />
      )}
     />
    </View>
    </GradientBackground>
  );
};

export default SelectClass;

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
