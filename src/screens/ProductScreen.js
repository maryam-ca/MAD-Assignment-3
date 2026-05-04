import { View, Text, Button, Image } from 'react-native';

export default function ProductScreen({ navigation }) {

  return (
    <View style={{
      flex:1,
      justifyContent:'center',
      alignItems:'center'
    }}>
      <Image
        source={{
          uri:'https://picsum.photos/250'
        }}
        style={{
          width:200,
          height:200
        }}
      />

      <Text style={{
        fontSize:22,
        marginTop:10
      }}>
        Samsung Mobile
      </Text>

      <Text>$500</Text>

      <Text style={{
        margin:10
      }}>
        Best quality smartphone
      </Text>

      <Button
        title="Add To Cart"
        onPress={() => navigation.navigate("Cart")}
      />

    </View>
  );
}
