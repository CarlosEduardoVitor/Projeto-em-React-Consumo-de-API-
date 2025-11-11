import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Container, Owner, Loading, BackButton, IssuesList, PageActions, FilterSystem } from "./style";
import api from '../../services/api'
import { FaArrowLeft } from 'react-icons/fa'



export default function Repositorio(){

    const [repo, setRepo] = useState({}) // é apenas 1 objeto, por isso nao usamnos o arry, e sim objeto
    const [issues, setIssues] = useState([]) // Na issues, ha varias, entao, consequentemente sera arrays, por ser varias issues

    const [loading, setLoading] = useState(true) // UseState do Loading para que sempre esteja rue, para o carregamento 


    const { repositorio } = useParams(); // Usamos esse const para criarmos  um parametro e depois utilizamos o {decodeURIComponent(repositorio)} para pegar o parametro que entramos e apresentar na tela : 
    /* 
    <Container style={{color: '#FFF'}}>
         {decodeURIComponent(repositorio)}
        </Container> 
        
    */

    const [page, setPage] = useState(1) // UseState para a paginação, e deixa no 1 por que sempre começa na primeira pagina

    const [filter, setFilter] = useState('all')

    useEffect(() => {
        
        async function load() {

            try{
                const nomeRepo = decodeURIComponent(repositorio)

            const [repositorioData, issuesData] = await Promise.all([ // Dessa forma com o Promise.all conseguimos fazer duas requisições await em precisar criar duas constantes, ficando mais organizqdo e otimizado
                api.get(`/repos/${nomeRepo}`),
                api.get(`/repos/${nomeRepo}/issues`, {
                    params: { // dessa forma fazemos a paginação
                       state: `${filter}`,
                       per_page: 5
                    }
                })
            ]);

            setRepo(repositorioData.data) // estamos o usando o .data pq é onde o axios armazena 
            setIssues(issuesData.data)
            console.log(issuesData.data)
            } catch (error) {
                console.error("Error ao buscar dads: ", error)
            } finally {
                setLoading(false);
            }
            

        }
        load();

    }, [repositorio]);


    useEffect(() => {
        async function loadissues() {
            setLoading(true)
            try {
                const nomeRepo = decodeURIComponent(repositorio) // esse repositrio é o parametro que indicamos com o useParams que fizemos no topo, ele que é utilizado

            const response = await api.get(`/repos/${nomeRepo}/issues`, {
                params: {
                    state: `${filter}`,
                    page,
                    per_page: 5,
                }, // Esses são os parametros para o axios, falando para ele pegar apenas a issues que tiverem o status open, da pagina que esta salva no nosso page (o numero da pagina), e quantos issues por pagina com o per_page

            }); // Requisição get da api para pegar s issues utilizando o nome guardado no nomeRepo

            setIssues(response.data);
            } catch (error) {
                console.error("Error ao buscar issues", error)
            } finally {
                setLoading(false)
            }
        } loadissues()// sempre que for uma requisição, usa o async
    }, [repositorio, page, filter]); 

    function handlePage(action){
        setPage(action === 'back' ? page - 1 : page + 1) // um ternario que é quase a mesma coisa de if e else, aqu estamos falando que se a ação que ocorrer no botao for back, ele vai pegar o numnero que esta no Page e diminuir um, caso contrario vai pegar o numero que esta setado no page e somar 1
    }

    function handleFilter(action) {
            if(action === 'all'){
                setFilter('all')
            } else if (action === 'open'){
                setFilter('open')
            } else {
                setFilter('closed')
            }
    }

    if(loading){ // Usamos esse if para carregamnto de informações caso a internet esteja ruim
        return(
            <Loading> 
            <h1>Carregando...</h1>
            </Loading>
        )
    }

    return(
        <Container> 
            <BackButton to="/"> 
                <FaArrowLeft color="black" size={30} />
            </BackButton>

            <Owner>
                <img src={repo.owner.avatar_url} alt={repo.owner.login} />
                <h1>{repo.name}</h1>
                <p>{repo.description}</p>
            </Owner>
            <FilterSystem>
                <button type="button" onClick={() => handleFilter('all')}
                disabled={filter === 'all'}
                    >All</button>
                <button type="button" onClick={() => handleFilter('open')}
                disabled={filter === 'open'}    
                    >Open</button>
                <button type="button" onClick={() => handleFilter('closed')}
                disabled={filter === 'closed'}    
                    >Closed</button>
            </FilterSystem>
            <IssuesList>
                {issues.map(issues => (
                    <li key={String(issues.id)}>
                        <img src={issues.user.avatar_url} alt={issues.user.login} />
                        
                        <div>
                            <strong>
                                <a href={issues.html_url}>{issues.title}</a>

                                {issues.labels.map(label => (
                                    <span key={String(label.id)}>{label.name}</span>
                                ))}
                            </strong>
                            <p>{issues.user.login}</p>
                        </div>
                    </li>
                ))}
            </IssuesList>


            <PageActions>
                <button type="button" onClick={() => handlePage("back")}
                    disabled={page < 2}
                    >
                    Voltar
                </button>
                <button type="button" onClick={() => handlePage("next")}>
                    Próxima
                </button>
            </PageActions>
        </Container>
    )

    // no button usamos o desable para fazer a desabilitação dele caso esteja na primeira pagina, colocamos o dessable ai com a regra, e fazemos o estilo no styled, com o & comercial
}