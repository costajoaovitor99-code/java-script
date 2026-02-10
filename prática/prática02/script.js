function verificar() {
  var data = new Date();
  var ano = data.getFullYear();
  var Fano = document.getElementById("txtano");
  var res = document.querySelector("#res");
  if (Fano.value.length == 0 || Number(Fano.value) > ano) {
    window.alert("[ERRO] Verifiuqe os dados e tente novamente!");
  } else {
    var fsex = document.getElementsByName("radsex");
    var idade = ano - Number(Fano.value);
    var gênero = "";
    var img = document.createElement("img");
    img.setAttribute("id", "foto");   
    if (fsex[0].checked) {
      gênero = "homem";
      if (idade >= 0 && idade < 30) {
        img.setAttribute('src', 'imagens/homem-jovem.jpg')
      } 
      else if (idade >= 30 && idade < 60) {
        img.setAttribute('src', 'imagens/homem-adulto.jpg')
      } 
      else {
        img.setAttribute('src', 'imagens/homem-idoso.jpg')
      }
    } else if (fsex[1].checked) {
      gênero = "mulher";
      if (idade >= 0 && idade < 30) {
        img.setAttribute('src', 'imagens/mulher-jovem.jpg')
      } 
      else if (idade >= 30 && idade < 60) {
        img.setAttribute('src', 'imagens/mulher-adulta.jpg')
      } 
      else {
        img.setAttribute('src', 'imagens/mulher-idosa.jpg')
      }
    }
    res.style.textAlign = "center";
    res.innerHTML = `Detectamos ${gênero} com ${idade} anos`;
    res.appendChild(img)
  }
}
