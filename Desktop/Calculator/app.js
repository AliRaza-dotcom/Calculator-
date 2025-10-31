function Inputvalue(value) {
  var input = document.getElementById("input");
  input.value += value;
}

function Result() {
  var input = document.getElementById("input");
  try {
    input.value = eval(input.value);
  } catch {
    input.value = "Error";
  }
}

function AllClear() {
  document.getElementById("input").value = "";
}

function Clear() {
  var input = document.getElementById("input");
  input.value = input.value.slice(0, -1);
}