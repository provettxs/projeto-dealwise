# Plano de Testes de Software

<span style="color:red">Pré-requisitos: <a href="(<02-Especificação do Projeto.md>)"> Especificação do Projeto</a></span>, <a href="(<04-Projeto de Interface.md>)"> Projeto de Interface</a>

Os requisitos para realização dos testes de software são:

- Site publicado na internet;
- Navegador da internet: Chrome, Firefox ou Edge.

<table>
 <tr>
  <th>Caso de teste</th>
  <th>Requisitos associados</th>
  <th>Objetivo do teste</th>
  <th>Passos</th>
  <th>Critérios de êxito</th>
  <th>Responsável</th>
 </tr>
 <tr>
  <td>CT-01: Verificar o funcionamento dos links da página Home</td>
  <td>
   <ul>
    <li>RF-001:	O website deverá permitir que os seus usuários realizem o cadastro de suas contas.</li>
   <li>RF-002:	O website deverá permitir que os seus usuários acessem contas previamente cadastradas.</li>
   <li>RF-006:	O website deverá permitir que os seus usuários visitem a página da loja anunciante para que possam prosseguir com a compra.</li>
    <li>RF-014:	O website deverá permitir aos usuários acessarem um descritivo dos termos de serviço e da política de privacidade.</li>
   </ul>
  </td>
  <td>Verificar se os links da página Home estão encaminhando para as respectivas páginas corretamente</td>
  <td>
   <ol>
    <li>Acessar o navegador.</li>
    <li>Informar o endereço do site.</li>
    <li>Visualizar a página Home.</li>
    <li>Clicar nos links da página Home.</li>
   </ol>
   </td>
  <td>Todos os links da página Home devem encaminhar os usuários para as páginas descritas.</td>
  <td>Gabriel</td>
 </tr>
</table>

<table>
 <tr>
  <th>Caso de teste</th>
  <th>Requisitos associados</th>
  <th>Objetivo do teste</th>
  <th>Passos</th>
  <th>Critérios de êxito</th>
  <th>Responsável</th>
 </tr>
 <tr>
  <td>CT-02: Verificar o cadastro de usuários</td>
  <td>
   <ul>
    <li>RF-001: O website deverá permitir que os seus usuários realizem o cadastro de suas contas.</li>
   </ul>
  </td>
  <td>Verificar se o cadastro está sendo feito corretamente.</td>
  <td>
   <ol>
    <li>Acessar o navegador.</li>
    <li>Informar o endereço do site.</li>
    <li>Visualizar a página Home.</li>
    <li> Clicar em "Cadastre-se", no Menu.</li>
    <li>Preencher o formulário e clicar em “Cadastrar”.</li>
   </ol>
   </td>
  <td>Deve ocorrer uma validação das informações fornecidas pelo usuário, e ao clicar em "Cadastrar", deve aparecer a mensagem "Usuário cadastrado com sucesso".</td>
  <td>Tayna Santos</td>
 </tr>
</table>

<table>
 <tr>
  <th>Caso de teste</th>
  <th>Requisitos associados</th>
  <th>Objetivo do teste</th>
  <th>Passos</th>
  <th>Critérios de êxito</th>
  <th>Responsável</th>
 </tr>
 <tr>
  <td>CT-03: Verificar o login de usuários</td>
  <td>
   <ul>
   <li>RF-002: O website deverá permitir que os seus usuários acessem contas previamente cadastradas.</li>
   </ul>
  </td>
  <td>Verificar se o login está sendo feito corretamente. </td>
  <td>
   <ol>
    <li>Acessar o navegador.</li>
    <li>Informar o endereço do site.</li>
    <li>Visualizar a página Home.</li>
    <li>Clicar em “Entrar”, no menu.</li>
    <li>Preencher seus dados e clicar em “Entrar”.</li>
   </ol>
   </td>
  <td>Após o login, o usuário deverá ser redirecionado para a sua página de perfil.</td>
  <td>Leandro Amelio</td>
 </tr>

<table>
 <tr>
  <th>Caso de teste</th>
  <th>Requisitos associados</th>
  <th>Objetivo do teste</th>
  <th>Passos</th>
  <th>Critérios de êxito</th>
  <th>Responsável</th>
 </tr>
 <tr>
  <td>CT-04: Verificar se o usuário consegue registrar e logar na área de anunciante corretamente</td>
  <td>
   <ul>
    <li>RF-007: O website deve disponibilizar o usuário cadastrar sua própria empresa para que seus produtos sejam divulgados.</li>
   <li>RF-016: O website deverá permitir que os anunciantes faça login para divulgar seus produtos.</li>
   </ul>
  </td>
  <td>Verificar se é possível registrar e logar uma empresa para que seja possível adicionar produtos ao site</td>
  <td>
   <ol>
    <li>Acessar o navegador.</li>
    <li>Informar o endereço do site.</li>
    <li>Visualizar a página Home.</li>
    <li>Clicar no menu "hambúrguer".</li>
    <li>Acessar a área de anunciante.</li>
    <li>Clicar em "não tem uma conta?" e fazer o cadastro.</li>
    <li>Fazer o login.</li>
   </ol>
   </td>
      <td>Todos os usuários devem ser capazes de registrar uma conta para que seja posssível divulgar seus produtos.</td>
  <td>Paulo Cezar Paz Rocha</td>
 </tr>
</table>

<table>
 <tr>
  <th>Caso de teste</th>
  <th>Requisitos associados</th>
  <th>Objetivo do teste</th>
  <th>Passos</th>
  <th>Critérios de êxito</th>
  <th>Responsável</th>
 </tr>
 <tr>
  <td>CT-05: Verificar se o usuário consegue encontrar, pesquisar e interagir de forma dinâmica com os produtos do website.</td>
  <td>
   <ul>
    <li>RF-03: O website deverá permitir que os seus usuários enviem uma requisição composta por palavras-chave para localizar os itens de interesse.</li>
    <li>RF-05: O website deverá permitir com que os seus usuários apliquem filtros de busca.</li>
    <li>RF-12: O website deverá permitir que os seus usuários visualizem fotos dos produtos.</li>
    <li>RF-13: O website deverá permitir que os seus usuários visualizem uma pequena descrição de cada produto.</li>
   </ul>
  </td>
  <td>Verificar se é possível o usuário executar certas ações para ter facilidade em encontrar as melhores ofertas de produtos no website.</td>
  <td>
   <ol>
    <li>Acessar o navegador.</li>
    <li>Informar o endereço URL do site.</li>
    <li>Visualizar a página Home.</li>
    <li>Navegar até a área da parte de produtos.</li>
    <li>Pesquisar nome de produto na Search Bar e/ou clicar em "Ver Produto" nos cards das opções de produtos.</li>
    <li>Ter a ação de favoritar os produtos e ver quais os produtos já foram favoritados, quais que possuem menor e/ou maior preço do website.</li>
    <li>Ter a ação de poder visualizar uma descrição breve e de qual empresa oficial aquele produto pertence.</li>
   </ol>
   </td>
      <td>Todos os usuários devem ser capazes de ter interatividade e facilidade quando forem pesquisarem e visualizarem as opções de produtos.</td>
  <td>Enzo Moreira Provetti</td>
 </tr>
</table>

<table>
 <tr>
  <th>Caso de teste</th>
  <th>Requisitos associados</th>
  <th>Objetivo do teste</th>
  <th>Passos</th>
  <th>Critérios de êxito</th>
  <th>Responsável</th>
 </tr>
  <tr>
  <td>CT-06: Verificar a página de perfil de usuários cadastrados</td>
  <td>
   <ul>
   <li>RF-009	O site deve permitir ao usuário verificar as informações registradas no cadastro na página Perfil, após fazer seu login.</li>
   </ul>
  </td>
  <td>Verificar se a página Perfil está apresentando as informações cadastradas pelo usuário corretamente. </td>
  <td>
   <ol>
    <li>Acessar o navegador.</li>
    <li>Informar o endereço do site.</li>
    <li>Visualizar a página Home.</li>
    <li>Clicar em "Cadastre-se", no Menu.</li>
    <li>Preencher o formulário e clicar em “Cadastrar”.</li>
    <li>Visualizar a página Login.</li>
    <li>Preencher seus dados e clicar em “Entrar”.</li>
    <li>Visualizar a página Perfil.</li>
   </ol>
   </td>
  <td>As informações registradas pelo usuário no momento do cadastro devem estar disponibilizadas na página Perfil.</td>
  <td>Diogo Ribeiro</td>
 </tr>
</table>

