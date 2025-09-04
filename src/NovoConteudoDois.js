//import { render } from 'React'
import React, { Component } from 'react';

class NovoConteudoDois extends Component {  
    state = {

        name: '',
        idade: ''

    }


    handleSumit = (e) => {  
        e.preventDefault();
        const { name } = this.state; 
        const {idade} = this.state;
        
        console.log('funcionou', name);
        console.log('funcionou', idade);
    }

    handleNameInputChange = (e) => {   
        this.setState({
            name: e.target.value
        });
    }
    handleIdadeInputChange = (e) => {
        this. setState({
            idade: e.target.value
        });
    }
    render() {

        const { name, idade } = this.state; 
        return (
            <section>
                <form onSubmit={this.handleSumit}>
                    <label>  
                        Nome:
                        <input type="text" placeholder="Nome" value={name} onChange={this.handleNameInputChange} />
                    </label>
                    <br></br>
                    <br></br>
                    <label>
                        Idade:
                        <input type="number" placeholder="Idade" value={idade} onChange={this.handleIdadeInputChange} />
                    </label>
                    <br></br>

                <button type='submit'>Enviar</button>
                </form>
            <h3>{ name } </h3>
            <h3>{idade}</h3>
            </section>
        )
    }
}


export default NovoConteudoDois;