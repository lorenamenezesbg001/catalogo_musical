import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";

import { setupDatabase } from "./database/database";

import Cadastro from "./Screens/Cadastro";
import Login from "./Screens/Login";
import Home from "./Screens/Home";
import Lista from "./Screens/Lista";
import DetalhesAlbum from "./Screens/DetalhesAlbum";
import StackArtistas from "./Screens/StackArtistas";
import Informacoes from "./Screens/Informacoes";
import SobreOTema from "./Screens/SobreOTema";
import MeusAlbuns from "./Screens/MeusAlbuns";

const Drawer = createDrawerNavigator();

export default function App() {

    const [db, setDb] = useState(null);

    useEffect(() => {

        async function iniciarBanco() {

            try {
                const banco = await setupDatabase();
                setDb(banco);

            } catch (error) {
                console.log('Erro ao iniciar o banco:', error);
            }
        }

        iniciarBanco();

    }, []);

    if (!db) {
        return null;
    }

    return (

        <NavigationContainer>

            <Drawer.Navigator
                initialRouteName="Home"
                backBehavior="history"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#f5f599",
                    },

                    headerTintColor: "#6aaff0",

                    drawerActiveTintColor: "#f8a0c9",

                    drawerInactiveTintColor: "#6cb665"
                }}
            >

                <Drawer.Screen
                    name="Home"
                    component={Home}
                    options={{
                        title: "Início",
                        drawerLabel: "Início"
                    }}
                />

                <Drawer.Screen
                    name="Cadastro"
                    options={{
                        title: "Cadastro",
                        drawerLabel: "Criar conta"
                    }}
                >
                    {(props) => <Cadastro {...props} db={db} />}
                </Drawer.Screen>

                <Drawer.Screen
                    name="Login"
                    options={{
                        title: "Login",
                        drawerItemStyle: {
                            display: "none"
                        }
                    }}
                >
                    {(props) => <Login {...props} db={db} />}
                </Drawer.Screen>

                <Drawer.Screen
                    name="Lista"
                    component={Lista}
                    options={{
                        title: "Listagem de álbuns",
                        drawerLabel: "Álbuns"
                    }}
                />

                <Drawer.Screen
                    name="DetalhesAlbum"
                    component={DetalhesAlbum}
                    options={{
                        title: "Detalhes do álbum",
                        drawerItemStyle: {
                            display: "none"
                        }
                    }}
                />

                <Drawer.Screen
                    name="Artistas"
                    component={StackArtistas}
                    options={{
                        title: "Artistas",
                        drawerLabel: "Artistas"
                    }}
                />

                <Drawer.Screen
                    name="Informacoes"
                    component={Informacoes}
                    options={{
                        title: "Informações",
                        drawerLabel: "Informações"
                    }}
                />

                <Drawer.Screen
                    name="SobreOTema"
                    component={SobreOTema}
                    options={{
                        title: "Sobre o tema",
                        drawerLabel: "Sobre o tema"
                    }}
                />

                <Drawer.Screen
                    name="MeusAlbuns"
                    options={{
                        title: "Meus Álbuns",
                        drawerItemStyle: {
                            display: "none"
                        }
                    }}
                >
                    {(props) => <MeusAlbuns {...props} db={db} />}
                </Drawer.Screen>

            </Drawer.Navigator>

        </NavigationContainer>
    );
}
