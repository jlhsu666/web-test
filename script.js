function insRow(id){
  var x = document.getElementById(id).insertRow(1);
  var col1 = x.insertCell(0);
  var col2 = x.insertCell(1);
  var col3 = x.insertCell(2);
  col1.innerHTML = "訪客";
  col2.innerHTML = "987654321";
  col3.innerHTML = "18";
}