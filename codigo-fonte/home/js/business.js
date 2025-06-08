function validarCNPJ(cnpj) {
  cnpj = cnpj.replace(/[^\d]+/g, '');

  if (cnpj.length !== 14) return false;

  
  if (/^(\d)\1+$/.test(cnpj)) return false;

  let tamanho = cnpj.length - 2;
  let numeros = cnpj.substring(0, tamanho);
  let digitos = cnpj.substring(tamanho);
  let soma = 0;
  let pos = tamanho - 7;
  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado !== parseInt(digitos.charAt(0))) return false;

  tamanho = tamanho + 1;
  numeros = cnpj.substring(0, tamanho);
  soma = 0;
  pos = tamanho - 7;
  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado !== parseInt(digitos.charAt(1))) return false;

  return true;
}


function registroBusiness(){
  const empresa = document.getElementById('nomeEmpresa').value;
  const cnpj = document.getElementById('cnpj').value;
  const senha = document.getElementById('senhaCadastro').value;
  const confirmaSenha = document.getElementById('confirmaSenha').value;

  if (empresa === '' || cnpj === '' || senha === '' || confirmaSenha === '') {
    alert('Preencha todos os campos!');
    return;
  }

  if (senha !== confirmaSenha) {
    alert('As senhas não coincidem!');
    return;
  }
  if (!validarCNPJ(cnpj)) {
  alert('CNPJ inválido! Digite um CNPJ válido.');
  return;
}
  const dados = {
    empresa: empresa,
    cnpj: cnpj,
    senha: senha
  };

  localStorage.setItem(cnpj, JSON.stringify(dados));

  alert('Cadastro realizado com sucesso!');
}




function logBusinesss(){
    const cnpj = document.getElementById ('CNPJBusiness').value;
    const senha = document.getElementById ('senhaBusiness').value;

    const dados = JSON.parse(localStorage.getItem(cnpj));

    localStorage.setItem('empresaLogada', dados.empresa);
    
    if (!dados){
        alert ('Usuário não encontrado!');
        return;
    }
    if(senha === dados.senha){
        alert(`Bem Vindo ${dados.empresa}!`);
        location.href = '../produtos/index.html'
    }else{
        alert('Senha Incorreta')
    }

  }
    function olaEmpresa(){
  var olaEmpresa = document.getElementById('empresa');
  olaEmpresa.innerHTML = `<h1>Olá ${dados.empresa}`;
}
