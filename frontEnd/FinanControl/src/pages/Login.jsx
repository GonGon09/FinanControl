import { useNavigate, Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { enderecoServidor } from '../utils/utils'

import { MdEmail, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import EstilosLogin from "../styles/EstilosLogin"
import logo from '../assets/logo.png'

export default function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('admin@gmail.com')
    const [senha, setSenha] = useState('123')
    const [mensagem, setMensagem] = useState('')

    const [lembrar, setLembrar] = useState(false)
    const [mostrarSenha, setMostrarSenha] = useState(false)

    async function botaoEntrar(event) {
        event.preventDefault()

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

            console.log(resposta);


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
                navigate('/principal')
                localStorage.setItem('UsuarioLogado', JSON.stringify({ ...dados, lembrar }))
            } else {
                setMensagem('Email ou senha inválidos ' + dados.message)
            }


        } catch (erro) {
            setMensagem(`Erro ao realizar login:${erro.message}`)
        }
    }

    useEffect(() => {
        async function buscarUsuario() {
            const usuarioLogado = await localStorage.getItem('UsuarioLogado')

            if (usuarioLogado != null) {
                const usuario = JSON.parse(usuarioLogado)
                if (usuario.lembrar == true) {
                    navigate('/principal')
                }
            }
        }
        buscarUsuario()
    }, [])


    return (
        <div style={EstilosLogin.container}>
            <header style={EstilosLogin.cabecalho}>
                <img src={logo} style={EstilosLogin.iconeLogo} />
                <div>
                    <h1 style={EstilosLogin.nomeApp}>FinanControl</h1>
                    <p style={EstilosLogin.subtituloApp}>O seu controle financeiro</p>
                </div>
            </header>

            <main style={EstilosLogin.conteudoPrincipal}>
                <form style={EstilosLogin.formularioLogin}>
                    <h2 style={EstilosLogin.titulo}>Acesse sua conta</h2>

                    <div style={EstilosLogin.grupoInput}>
                        <MdEmail style={EstilosLogin.iconeInput} />
                        <input type="email" style={EstilosLogin.input} placeholder="Digite seu email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div style={EstilosLogin.grupoInput}>
                        <MdLock style={EstilosLogin.iconeInput} />
                        <input type={mostrarSenha == true ? "text" : "password"} style={EstilosLogin.input} placeholder="Digite sua senha" onChange={(e) => setSenha(e.target.value)} />
                        <button style={EstilosLogin.alternarVisibilidade} type="button" value={senha} onClick={() => setMostrarSenha(!mostrarSenha)}>
                            {mostrarSenha == true ? <MdVisibility /> : <MdVisibilityOff />}
                        </button>
                    </div>

                    <div style={EstilosLogin.entreOpcoes}>
                        <div style={EstilosLogin.containerCheckbox}>
                            <input type="checkbox" style={EstilosLogin.checkbox} checked={lembrar} onChange={(e) => setLembrar(e.target.checked)} />
                            <label>Lembrar-me</label>
                        </div>
                        <a href="#" style={EstilosLogin.esqueceuSenha}>Esquecia senha</a>
                    </div>

                    <button type="submit" onClick={botaoEntrar} style={EstilosLogin.botaoEntrar}>
                        Entrar
                    </button>

                    <p style={EstilosLogin.mensagemFeedback}>{mensagem}</p>
                </form>
            </main>

        </div>
    )
}


