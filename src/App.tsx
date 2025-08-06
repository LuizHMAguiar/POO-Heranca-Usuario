import './App.css'
import { Administrador } from './models/Administrador'
import { Usuario } from './models/Usuario'

function App() {
  const adm = new Administrador('admin', 'admin@email.com');
  adm.alterarCodigoSeguranca('codigo super secreto');

  const usu = new Usuario('usuario', 'usuario@email.com');
  
  return (
    <>
    
      <p>Nome: {adm.getNome()}</p>
      <p>E-mail: {adm.getEmail()}</p>
      <p>Código Segurança: {adm.getCodigoSeguranca()}</p>
      <p>Senha 123? {adm.autenticar('123') ? 'Autenticado' : 'Não autenticado'}</p>
      <hr />
      <p>Nome: {usu.getNome()}</p>
      <p>E-mail: {usu.getEmail()}</p>
      <p>Senha 456? {usu.autenticar('456') ? 'Autenticado' : 'Não autenticado'}</p>
      <hr />
    </>
  )
}

export default App
