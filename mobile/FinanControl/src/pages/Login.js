import { View, Text, Button, TextInput, TouchableOpacity, Image, Switch } from 'react-native'
import { useState, useEffect } from 'react'
import { enderecoServidor } from '../utils'
import Principal from './Principal'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { LinearGradient } from 'expo-linear-gradient'
import { EstilosLogin, coresLogin } from '../styles/EstilosLogin'
import { MaterialIcons } from '@expo/vector-icons'
import { corFundo2, corPrincipal } from '../styles/Estilos'

export default function Login({ navigation }) {
    const [email, setEmail] = useState('admin@gmail.com')
    const [senha, setSenha] = useState('123')
    const [mensagem, setMensagem] = useState('')

    const [lembrar, setLembrar] = useState(false)
    const [mostrarSenha, setMostrarSenha] = useState(false)


    async function botaoEntrar() {

        try {
            if (email == '' || senha == '') {
                setMensagem('Preencha todos os campos')
                return
            }

            const dadosLogin = {
                "email": email,
                'senha': senha
            }

            const resposta = await fetch(`${enderecoServidor}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosLogin)
            })

            console.log("teste" + JSON.stringify(dadosLogin));
            if (resposta.status == 404) {
                setMensagem(`Rota não encontrada: ${resposta.url}`)
                return
            }

            const dados = await resposta.json()

            console.log(dados);

            if (resposta.status == 500) {
                setMensagem(`Erro no servidor: ${dados.message}`)
                return
            }

            if (resposta.status != 200) {
                setMensagem(dados.message)
                return
            }

            if (resposta.ok) {
                navigation.navigate('MenuDrawer')
                AsyncStorage.setItem('UsuarioLogado', JSON.stringify({...dados, lembrar}))
            } else {
                setMensagem('Email ou senha inválidos ' + dados.message)
            }


        } catch (erro) {
            setMensagem(`Erro ao realizar login:${erro.message}`)
        }
    }

    useEffect(() => {
        async function buscarUsuario() {
            const usuarioLogado = await AsyncStorage.getItem('UsuarioLogado')

            if (usuarioLogado != null) {
                const usuario = JSON.parse(usuarioLogado)
                if (usuario.lembrar == true) {
                    navigation.navigate('MenuDrawer')
                }
            }
        }
        buscarUsuario()
    }, [])


    return (
        <View style={EstilosLogin.container}>
            <LinearGradient colors={[corFundo2, corPrincipal]} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} style={EstilosLogin.gradiente}>


                <View style={EstilosLogin.cabecalho}>
                    <Image source={require('../../assets/logo.png')} style={EstilosLogin.iconeLogo} />
                    <View>
                        <Text style={EstilosLogin.nomeApp}>FinanControl</Text>
                        <Text style={EstilosLogin.subtituloApp}>O seu controle financeiro</Text>
                    </View>
                </View>

                <View style={EstilosLogin.conteudoPrincipal}>
                    <View style={EstilosLogin.formularioLogin}>
                        <Text style={EstilosLogin.titulo}>Acesse sua conta</Text>

                        <View style={EstilosLogin.grupoInput}>
                            <MaterialIcons name='email' size={22} style={EstilosLogin.iconeInput} />

                            <TextInput style={EstilosLogin.input}
                                placeholder="Digite seu email"
                                placeholderTextColor={coresLogin.placeholder}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType='email-address'
                                autoCapitalize='none' />

                        </View>

                        <View style={EstilosLogin.grupoInput}>
                            <MaterialIcons name='lock' size={22} style={EstilosLogin.iconeInput} />

                            <TextInput style={EstilosLogin.input}
                                placeholder="Digite sua senha"
                                placeholderTextColor={coresLogin.placeholder}
                                value={senha}
                                onChangeText={setSenha}
                                secureTextEntry={!mostrarSenha} />

                            <TouchableOpacity style={EstilosLogin.alternarVisibilidade}
                                onPress={() =>
                                    setMostrarSenha(!mostrarSenha)}>

                                <MaterialIcons size={24} color={coresLogin.icone}
                                    name={mostrarSenha == true ? 'visibility-off' : 'visibility'} />

                            </TouchableOpacity>
                        </View>

                        <View style={EstilosLogin.entreOpcoes}>
                            <View style={EstilosLogin.containerCheckbox}>
                                <Switch value={lembrar} onValueChange={setLembrar} />
                                <Text style={EstilosLogin.rotuloCheckbox}>Lembrar-me</Text>
                            </View>
                            <Text href="#" style={EstilosLogin.esqueceuSenha}>Esquecia senha</Text>
                        </View>

                        <TouchableOpacity onPress={botaoEntrar} style={EstilosLogin.botaoEntrar}>
                            <Text style={EstilosLogin.textoBotaoEntrar}>Entrar</Text>
                        </TouchableOpacity>

                        <Text style={EstilosLogin.mensagemFeedback}>{mensagem}</Text>
                    </View>
                </View>

            </LinearGradient>
        </View>
    )
}