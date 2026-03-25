const loopAm = () => {
  const rows = Number(valOne.value);
  const cols = Number(valTwo.value);
  if (rows == "" || cols == "" || rows < 0 || cols < 0) {
    alert(
      "Oops!!!! Sorry! input must not be empty and must not be number less than 1",
    );
  } else {
    let output = "<table>";
    for (i = 1; i <= rows; i++) {
      output += "<tr>";
      for (j = 1; j <= cols; j++) {
        // selectOption.value = ''
        let operation = selectOption.value;
        if (selectOption.value === "*") {
          let multiply = i * j;
          output += `<td>${i}*${j}= ${multiply}</td>`;
        } else if (selectOption.value === "+") {
          let add = i + j;
          output += `<td>${i}+${j}= ${add}</td>`;
        } else if (selectOption.value === "-") {
          let subtract = i - j;
          output += `<td>${i}-${j}= ${subtract}</td>`;
        } else if (selectOption.value === "/") {
          let divide = i / j;
          output += `<td>${i}/${j}= ${divide.toFixed(2)}</td>`;
        } else {
          alert("You must pick from the Operand");
        }
      }
      output += "</tr>";
    }
    output += "</table>";
    show.innerHTML = output;
  }
};
