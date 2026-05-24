function changeFont(event){
  event.preventDefault();

  let text = document.getElementById("textinput").value;
  let fontname = document.getElementById("fonts").value;
  let formattedText = document.getElementById("newtext");

  formattedText.value = text;
  formattedText.style.fontFamily = fontname;
}