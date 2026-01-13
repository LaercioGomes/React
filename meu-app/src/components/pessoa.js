function Pessoa(props) {
  return (
    <div>
      <img src={props.foto} alt={props.nome} />
      <h2>Nome: {props.nome}</h2>
      <h3>Idade: {props.idade}</h3>
      <h4>Profissão: {props.profissao}</h4>
    </div>
  )
}

export default Pessoa
