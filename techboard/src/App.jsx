import './App.css'
import {FormularioDeEvento} from './componentes/FormularioDeEvento'

function TituloFormulario(props) {

  return (

    <h2> {props.children}</h2>
  )

}

function CampoFormulario({ children }) {

  return (

    <fieldset>
      {children}

    </fieldset>
  )
}

function Label(){

  return (

    <label> 


    </label>
  )
}





function App() {


  return (



    <main>
      <header>
        <img src="/logo.png" alt="logo" />

      </header>
      <section>
        <img src="/banner.png" alt="banner" />
      </section>

      <FormularioDeEvento />
    </main>

  )
}

export default App
