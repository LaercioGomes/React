import './App.css';

import HelloWord from './components/helloword';
import SayMyName from './components/SayMyName';
import Pessoa from './components/pessoa';

const name = 'Laércio'

function App() {
  return (
    <div className="App">

      <HelloWord />
      <SayMyName name="Laércio" />
      <Pessoa
        nome="João"
        idade={30}
        profissao="Engenheiro"
        foto="https://fastly.picsum.photos/id/913/200/300.jpg?hmac=DjpzGA27POHBn03vW7UxM5gI9phMxuAZ4hSKcRfJD9Y"/>

    </div>
  );
}

export default App;
