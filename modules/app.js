const $ = s => document.querySelector(s);

$("#lista").innerHTML = ENFERMEDADES.map(e => `
  <article class="ficha" id="f-${e.id}" style="border-top-color:${e.color}">
    <h3>${e.nombre}</h3><p class="agente">${e.agente}</p>
    <details><summary>Ver ficha</summary>
      <h4>En las hojas</h4><p>${e.hojas}</p>
      <h4>En tallos y frutos</h4><p>${e.tallos}</p>
      <h4>Condiciones que lo favorecen</h4><p>${e.condiciones}</p>
      <h4>Cómo prevenirlo</h4><p>${e.procedimiento}</p>
      <h4>Cuándo</h4><p>${e.cuando}</p>
    </details>
  </article>`).join("");

$("#tabla").innerHTML = ENFERMEDADES.map(e =>
  `<tr><th>${e.nombre}</th><td>${e.medidas}</td><td>${e.procedimiento}</td><td>${e.cuando}</td></tr>`).join("");

$("#opciones").innerHTML = ENFERMEDADES.flatMap(e => e.signos.map(s =>
  `<label class="op"><input type="checkbox" data-id="${e.id}"> ${s}</label>`)).join("");

$("#opciones").addEventListener("change", () => {
  const n = {};
  document.querySelectorAll("#opciones input:checked").forEach(i => n[i.dataset.id] = (n[i.dataset.id] || 0) + 1);
  const orden = ENFERMEDADES.filter(e => n[e.id]).sort((a, b) => n[b.id] - n[a.id]);
  $("#res-sintomas").innerHTML = orden.length
    ? "<b>Los signos marcados coinciden con:</b><ul>" + orden.map(e =>
        `<li><a href="#f-${e.id}" data-ficha="${e.id}">${e.nombre}</a>: ${n[e.id]} de ${e.signos.length} signos</li>`).join("") +
      "</ul>Es una primera orientación, no un diagnóstico."
    : "Aún no has marcado ningún signo.";
});

// Abre la ficha al pulsar un resultado
document.addEventListener("click", ev => {
  const id = ev.target.dataset.ficha;
  if (id) $(`#f-${id} details`).open = true;
});

function riesgo() {
  const t = +$("#temp").value, c = id => $("#" + id).checked;
  $("#t-val").textContent = t;
  const reglas = {
    temprano: [[t >= 24 && t <= 29, "temperatura"], [c("asp"), "riego o alternancia de humedad"], [c("nut"), "estrés nutricional"]],
    tardio:   [[t >= 15 && t <= 22, "temperatura"], [c("hum"), "humedad alta"], [c("moj"), "lluvia o rocío"], [c("ven"), "poca ventilación"]],
    moho:     [[t >= 20 && t <= 25, "temperatura"], [c("hum"), "humedad alta"], [c("ven"), "poca ventilación"]]
  };
  $("#res-riesgo").innerHTML = ENFERMEDADES.map(e => {
    const si = reglas[e.id].filter(r => r[0]).map(r => r[1]);
    const p = si.length / reglas[e.id].length;
    const nivel = p >= 0.66 ? "alto" : si.length >= 2 ? "medio" : "bajo";
    return `<p><span class="nivel ${nivel}">Riesgo ${nivel}</span> <b>${e.nombre}</b>${si.length ? "<br><small>Coincide: " + si.join(", ") + "</small>" : ""}</p>`;
  }).join("");
}
$("#riesgo").addEventListener("input", riesgo);
riesgo();
