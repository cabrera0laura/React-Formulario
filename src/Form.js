//import { render } from 'React'
import React, { Component } from 'react';

class Form extends Component {  
    state = {

        name: ''

    }


    handleSumit = (e) => {  
        e.preventDefault();
        const { name } = this.state;  
        
        console.log('funcionou', name);
    }

handleInputChange = (e) => {   
    this.setState({
        name: e.target.value
    })
}
    render() {

        const { name } = this.state;  
        return (
            <section>
                <form onSubmit={this.handleSumit}>
                    <label>  
                        Nome:
                        <input type="text" placeholder="Nome" value={name} onChange={this.handleInputChange} />
                    </label>

                <button type='submit'>Enviar</button>
                </form>
            <h3>{ name } </h3>
            </section>
        )
    }
}


export default Form;