import { View, Text, Button, StyleSheet  } from "react-native";

export default function UserList({users, onUserChanged}){
    const updateUser = async (id) => {
        try{
            const response = await fetch(`http://ip:3000/users/${id}`, 
                {
                    method: "PUT",
                    headers: {"Content-Type": "application/json"},
                    body : JSON.stringify({
                        name: "Nome Atualizado",
                        email: "atualizado@gmail.om"
                    })
                });
                await response.json();
                onUserChanged();

        }catch (error){
            console.error("Error PUT: ", error.message);

        }
    };
    const deleteUser = async (id) =>{
        try{
            await fetch(`http://ip:3000/users${id}`,{
                method: "DELETE"});
            onUserChanged();
        }catch(error){
            console.error("Error DELETE: " error.message)
        }
    };
    return(
        <View>
            {users.map((u)=> (
                < Key={u.id} style={StyleSheet.card}>

                    <Text style= {StyleSheet.text}>
                        {u.nome} - {u.email}
                    </Text>

            <View>
                <Button title="Editar" onPress={()=> updateUse(u.id)}/>
                <Button title="Excluir" onPress={()=> updateUse(u.id)}/>
            </View>
        
                

            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {padding:10 ,marginBottom:10, backgroundColor: "#f2f2f2", borderRadius:5},
    text: { fontSize: 16, marginBottom: 5}
    buttons: { flexDirection: "row", justifyContent: "space-between"}
});