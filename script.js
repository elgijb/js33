const daySelect = document.getElementById("day");
const monthSelect = document.getElementById("month");
const yearSelect = document.getElementById("year");
const fioOutput = document.getElementById("fioOutput");


const adjectives = {
  7: "Умный",
  15: "Злой",
  11: "Вежливый",
  3: "Смелый"
};

const colors = {
  january: "синий",
  june: "фиолетовый",
  august: "салатовый"
};

const animals = {
  1997: "бык",
  2010: "орёл",
  2008: "тигр",
  2005: "волк"
};


function showResult() {
  console.log("Значение поменялось!");

  const adjective = adjectives[daySelect.value];
  const color = colors[monthSelect.value];
  const animal = animals[yearSelect.value];


  console.log(adjective);
  console.log(color);
  console.log(animal);

  fioOutput.value = adjective + " " + color + " " + animal;
}

daySelect.addEventListener("change", showResult);
monthSelect.addEventListener("change", showResult);
yearSelect.addEventListener("change", showResult);
