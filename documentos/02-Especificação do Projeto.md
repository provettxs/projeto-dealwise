# Especificação do Projeto

## Perfis de Usuários

<table>
<tbody>
<tr align=center>
<th colspan="2">Perfil 1: Consumidores Regulares</th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Usuários que desejam encontrar as melhores ofertas para os produtos que estão procurando. São pessoas que buscam boas promoções para economizar dinheiro.</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>
1. Acesso fácil à ferramenta de busca para realizar a pesquisa.<br>
2. Encontrar rapidamente os melhores preços e ofertas de um produto.<br>
3. Ter uma pesquisa eficiente que compare preços entre diferentes sites confiáveis.
</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Perfil 2: Consumidores pouco familiarizados com tecnologia </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Pessoas com pouca experiência em usar a internet ou navegar por sites de compras online. Podem ter dificuldade em encontrar ofertas por conta própria, então o sistema pode ser uma solução prática para ajudá-los. </td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>
1. Interface simples e intuitiva para facilitar o uso. <br>
2. Orientações claras sobre como usar a ferramenta de busca. <br>
3. Resultados de busca apresentados de forma clara e fácil de entender. 
</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Perfil 3: Empresas em busca de análise competitiva </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Empresas ou vendedores que querem comparar os preços de seus produtos com os de concorrentes no mercado. Podem usar a ferramenta para monitorar a concorrência e ajustar suas estratégias de preço e promoções de produtos.  </td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>
1. Obter uma visão clara e precisa dos preços e ofertas dos concorrentes.  <br>
2. Acesso a uma comparação detalhada entre diferentes empresas e suas ofertas.  <br>
</td>
</tr>
</tbody>
</table>



## Histórias de Usuários


| EU COMO... `QUEM`                                 | QUERO/PRECISO ... `O QUE`                                                                 | PARA ... `PORQUE`                                                                 |
|---------------------------------------------------|------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------|
| Consumidor regular                                | encontrar as melhores ofertas do produto X                                               | conseguir economizar dinheiro                                                    |
| Consumidor regular                                | encontrar as melhores ofertas do produto X de forma fácil e rápida                       | conseguir economizar tempo e ter menos estresse                                  |
| Consumidor regular                                | acompanhar histórico de ofertas do produto X na empresa Y                                | organizar-se financeiramente para a compra                                       |
| Consumidor pouco familiarizado com tecnologia     | comprar na internet de forma segura                                                      | evitar perder dinheiro em golpes                                                 |
| Consumidor pouco familiarizado com tecnologia     | encontrar as melhores ofertas do produto x                                               | conseguir economizar dinheiro                                                    |
| Consumidor pouco familiarizado com tecnologia     | encontrar as melhores ofertas do produto x de forma fácil e rápida                       | conseguir economizar tempo e ter menos estresse                                  |
| Empresa                                           | comparar os preços dos meus produtos com os principais concorrentes                      | monitorar a concorrência e traçar minha estratégia de venda                      |
| Empresa                                           | saber a visão dos meus consumidores sobre os produtos que comercializo e sobre a minha empresa | planejar ações de melhoria para os produtos que comercializo e sobre a minha empresa |

## Requisitos do Projeto

Requisitos do Projeto definem as necessidades e condições que um sistema deve atender. Dividem-se em:

### Requisitos Funcionais


| ID    | Descrição                                                                                                                         | Prioridade |
|-------|----------------------------------------------------------------------------------------------------------------------------------|------------|
| RF-01 | O website deverá permitir que os seus usuários realizem o cadastro de suas contas                                                | Alta       |
| RF-02 | O website deverá permitir que os seus usuários acessem contas previamente cadastradas                                            | Alta       |
| RF-03 | O website deverá permitir que os seus usuários enviem uma requisição composta por palavras-chave para localizar os itens de interesse | Alta       |
| RF-04 | O website deverá receber e processar as requisições dos usuários para buscar os melhores e mais bem avaliados anúncios em lojas online credibilizadas | Alta       |
| RF-05 | O website deverá permitir com que os seus usuários apliquem filtros de busca                                                     | Alta       |
| RF-06 | O website deverá permitir que os seus usuários visitem a página da loja anunciante para que possam prosseguir com a compra       | Alta       |
| RF-07 | O website deve disponibilizar o usuário cadastrar sua própria empresa para que seus produtos sejam divulgados       | Alta       |          
| RF-08 | Ao ser aberto, o website deverá instantaneamente pesquisar por produtos a partir de "prompts" de texto pré-selecionados          | Média      |
| RF-09 | O website deverá organizar os produtos pré-selecionados em categorias                                                            | Média      |
| RF-10 | O website deverá exibir as categorias dos produtos pré-selecionados em seu conteúdo                                             | Média      |
| RF-11 | O website deverá disponibilizar uma categoria exclusiva para os produtos da lista de interesse                                   | Média      |
| RF-12 | O website deverá permitir que os seus usuários visualizem fotos dos produtos                                                     | Baixa      |
| RF-13 | O website deverá permitir que os seus usuários visualizem uma pequena descrição de cada produto                                  | Baixa      |
| RF-14 | O website deverá permitir aos usuários acessarem um descritivo dos termos de serviço e da política de privacidade               | Baixa      |
| RF-15 | O website deverá permitir aos seus usuários visualizarem o perfil da loja anunciante no site “Reclame Aqui”               | Baixa      |


### Requisitos não Funcionais


| ID    | Descrição                                                                                                                         | Prioridade |
|-------|----------------------------------------------------------------------------------------------------------------------------------|------------|
| RNF-01 | Todas as funcionalidades devem ser executadas em até 5 segundos, garantindo uma experiência rápida e fluida para os usuários, sem interrupções ou delays                                                | Alta       |
| RNF-02 | O website deverá ser projetado para dispositivos diversos, mantendo um design atraente e responsivo em diferentes formatos de tela               | Alta      |
| RNF-03 | O website deve ser compatível com os principais navegadores, como o Google Chrome, Mozilla Firefox, Safari e Microsoft Edge, garantindo uma experiência consistente e sem falhas em todas as plataformas               | Média      |
| RNF-04 | O website deverá ser construído utilizando tags  HTML semânticas para ajudar em sua compreensão                | Média      |
| RNF-05 | O website deverá permitir que os usuários selecionem entre os modos de visualização claro e escuro                | Baixa      |

