function logBusinesss(){
    var login = document.getElementById ('CNPJBusiness').value;
    var senha = document.getElementById ('senhaBusiness').value;

    if(login == "10.573.521/0001-91" && senha == "mercadolivre"){
        location.href = '../produtos/index.html';
    }else{
        alert ('senha ou usuário incorretos');
    }
}