import styled, {keyframes, css} from 'styled-components'

export const Container = styled.div`
    max-width: 700px;
    background-color: white;
    border-radius: 4px;
    padding: 30px;
    margin: 80px auto;
    box-shadow: 0 0 20px rgba(0,0,0, 0.2);

    h1 {
        font-size: 20px ;
        display: flex;
        flex-direction: row;
        align-items: center;


        svg {
            margin-right: 10px;
        }
    }
`

export const Form = styled.form`

    margin-top: 30px;
    display: flex;
    flex-direction: row;


    input {
        flex: 1;
        border: 1px solid ${props => (props.$error ? '#F00' : '#EEE')}; // Usamos esse props para dizer que caso o setAlert for true, ele vai ficar vermelho indicando erro e caso seja false vai ficar normal
        padding: 10px 15px;
        border-radius: 4px;
        font-size: 17px;
    }
`

// Animação do botao

const animate = keyframes`
    from {
        transform: rotate(0deg);
    } to {
        transform: rotate(360deg);
    }
`;

export const SubmitButton = styled.button.attrs(props => ({type: 'submit', disabled: props.loading,}))` /* forma que utilizamos para colocar atributos */
    background-color: #0D2636;
    border: 0;
    border-radius: 4px;
    margin-left: 10px;
    padding: 0 15px;
    display: flex;
    align-items: center;
    justify-content: center;

    &[disabled]{
        cursor: not-allowed;
        opacity: 0.5;
    }

    ${
      props => props.loading && css`
        svg{
            animation: ${animate} 2s linear infinite;
        }
      `  
    }
`

export const List = styled.ul`
    list-style: none;
    margin-top: 20px;

    li {
        padding: 15px 0;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;

        & + li{ /* dessa forma nós fazemos com que ele ignore as seguintes estilizações para o primeiro e faça apenas no segundo a diante */
           border-top: 1px solid #EEE;
        }

        a {
            color: #0D2636;
            text-decoration: none;
        }
    }

`;

export const DeleteButton = styled.button.attrs({
    type: 'button'
})`

    margin-left: 6px;
    color: #0D2636;
    border: 0;
    padding: 8px 7px;
    outline: 0;
    border-radius: 4px;
`;