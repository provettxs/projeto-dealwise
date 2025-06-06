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