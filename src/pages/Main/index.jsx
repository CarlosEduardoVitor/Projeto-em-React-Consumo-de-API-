import React, { useState, useCallback, useEffect, useRef } from "react";

import {FaGithub, FaPlus, FaSpinner, FaBars, FaTrash} from 'react-icons/fa'
import {Container, Form, SubmitButton, List, DeleteButton} from './style'

import { Link } from 'react-router-dom'

import api from '../../services/api'

export default function Main(){
    const[newRepo, setNewRepo] = useState('')
    const[repositorio, setRepositorio] = useState([])
    const[loading, setLoading] = useState(false)
    const[alert, setAlert] = useState(null) // Tratamento de erro, caso o que ela esteja escrito, esteja errado

      //Ref para evitar salvar na primeira renderização, para assim conseguirmo salvar no localStorage
    const isMounted = useRef(false);


    //DidMount (buscar)
    useEffect(() => {
        const repoStorage = localStorage.getItem('repos')

        if(repoStorage){
            setRepositorio(JSON.parse(repoStorage))
        }
    }, []);


    //DidUpdate (salvar alterações)
    useEffect(() => {
    if (isMounted.current) {
      localStorage.setItem("repos", JSON.stringify(repositorio));
    } else {
      isMounted.current = true;
    }
  }, [repositorio]);


    function handleInputChange(e) { //Pegando o que a pessoa ta digitando e salvando o valor no newRepo para depois procurar pela api na url
        setNewRepo(e.target.value);
        setAlert(null) // Colocamos null para voltar a cor original quando a pessoa digitar
    }

    const handleDelete = useCallback((repo) => { // Usando callback novamente pois estamos utilizando o useState, aqui estamos criando uma const find, que recebera o repositorio.filter, que é usado para filtramos por nome, e o que ele tiver o nome diferente com relação o r.name, ele vai setar no setRepositorio, e depois usamos essa função para fazer um delete, e como usamos o onclick, ele vai aenas para o que a gente clicou 
        const find = repositorio.filter(r => r.name !== repo)
        setRepositorio(find);
    }, [repositorio]);

    const handleSubmit = useCallback((e) => { // Usamos a função callback pq estamos usando o useState dentro, e usando o useCallBack é o mais correto, porem ele nao pode ser async
        
        e.preventDefault()

        async function submit() { //Por isso criamos uma função async aqui 
            setLoading(true)
            try { // Verificação de tentativa e erro para saber se o consumo de api deu certo ou nao

                if(newRepo === ''){
                    throw new Error("Você precis aindicar um repositorio!")
                } // Tratamento de erro para caso ele nao coloque nada no repositorio 
                

                 const response = await api.get(`repos/${newRepo}`);

                 const hasRepo = repositorio.find(repo => repo.name  === newRepo); // aqui nos estamos criando uma constando para verificar se ha repositorio repetido, usando o .find q é do proprio javascript, nos fazemos uma arrow function que verifica se o repo.name ta com o mesmo nome do repositorio que esta sendo escrito (newRepo), assim caso estiverem igual, significa que é o mesmo, assim podemos impedir isso
                 
                 if (hasRepo){
                    throw new Error("Repositório duplicado")
                 } // Tratamento de erro para caso esteja duplicado 
    
                const data = { // Criando uma const para pegarmos os dados da api para que possamos usa-los depois ( sempre fique de olho no nome de cada dado no json, pois se escrito errado, não sera puxado)
                name: response.data.full_name,

                }

                setRepositorio([...repositorio, data]); // salvando os itens que estamos pegando da api no const data e salvando no setRepositorio para depois utilizar

                setNewRepo(''); // Deixamos vazio para que depois suma no input
        } catch (error) {
            setAlert(true) // Caso de erro o setAlert ficara true, o que deixara com uma marcação vermelha, assim mostrando pro usuario
            console.log(error);
        } finally {
            setLoading(false);
        }
            }

       

        submit(); // Retornando a função submit
    }, [newRepo, repositorio])  // Consumindo API com o axios com a url base, deixando a função assincrona e deixando o get da api em await, e isso sempre que for um submit no form  
        
    



    return(
        <Container>
            <h1>
             <FaGithub size={25} />
             Meus repositorios
            </h1>

            <Form onSubmit={handleSubmit} $error={alert}>
                <input type="text" placeholder="Adicionar repositorio" value={newRepo}  onChange={handleInputChange}/>

                <SubmitButton loading={loading ? 1 : 0}>{
                    loading ? (
                        <FaSpinner color="#FFF" size={14} />
                    ) : (<FaPlus color="#FFF" size={14}/>)
                    }
                    
                </SubmitButton>
            </Form>

            <List>
                {repositorio.map(repo => (
                    <li key={repo.name}>
                        <span>
                            <DeleteButton onClick ={() => handleDelete(repo.name)}>
                                <FaTrash size={14} />
                            </DeleteButton>
                            {repo.name}</span>
                        <Link to={`/repositorio/${encodeURIComponent(repo.name)}`}>
                            <FaBars size={20}/>
                        </Link> 
                    </li> /* esse encodeURIComponent(repo.name) serve para que o react , entenda que o caminho da url sejam pastas, e tente entrar e nao encontrar nada, mas assim, ele identifica como url  */
                ))}
            </List>
        </Container>
    )
}