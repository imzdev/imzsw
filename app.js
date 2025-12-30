let weekSelected = null;
let currentSession = null;

// Configuración de Rutinas (Basado en tus imágenes)
const RUTINAS = {
  "1": {
    name: "Semana 1 - AJUSTE (FL)",
    dias: {
      "1": [
        { id: "f_pullups", name: "Front pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "p_touch_ultra", name: "Pull ups to touch (banda ultra/fina)", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "tuck_adv_pull", name: "tuck advance pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_touch", name: "Tuck advance pull up to touch", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" },
        { id: "t_front_hold", name: "Touch front hold (banda fina)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "seg" }
      ],
      "2": [
        { id: "p_ultrawide", name: "Pull up ultrawide (banda fina)", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_ultrawide", name: "Touch ultra wide (banda fina)", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "p_touch_med", name: "Pull up to touch wide (banda media)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_pull2", name: "tuck advance pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_touch2", name: "Tuck advance pull up to touch", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" }
      ],
      "3": [
        { id: "f_pullups", name: "Front pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "p_touch_ultra", name: "Pull ups to touch (banda ultra/fina)", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "tuck_adv_pull", name: "tuck advance pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_touch", name: "Tuck advance pull up to touch", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" },
        { id: "t_front_hold", name: "Touch front hold (banda fina)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "seg" }
      ]
    }
  },
  "2": {
    name: "Semana 2 - CARGA (FL)",
    dias: {
      "1": [
        { id: "f_pullups", name: "Front pull ups", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "p_touch_ultra", name: "Pull ups to touch (banda ultra/fina)", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "tuck_adv_pull", name: "tuck advance pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_touch", name: "Tuck advance pull up to touch", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" },
        { id: "t_front_hold", name: "Touch front hold (banda fina)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "seg" }
      ],
      "2": [
        { id: "p_ultrawide", name: "Pull up ultrawide (banda fina)", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_ultrawide", name: "Touch ultra wide (banda fina)", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "p_touch_med", name: "Pull up to touch wide (banda media)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_pull2", name: "tuck advance pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_touch2", name: "Tuck advance pull up to touch", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" }
      ],
      "3": [
        { id: "f_pullups", name: "Front pull ups", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "p_touch_ultra", name: "Pull ups to touch (banda ultra/fina)", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "tuck_adv_pull", name: "tuck advance pull ups", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" },
        { id: "t_adv_touch", name: "Tuck advance pull up to touch", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "reps" },
        { id: "t_front_hold", name: "Touch front hold (banda fina)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "seg" }
      ]
    }
  },
  "3": {
    name: "Semana 3 - IMPACTO (FL)",
    dias: {
      "1": [
        { id: "f_pullups", name: "Front pull ups", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "p_touch_ultra", name: "Pull ups to touch (banda ultra/fina)", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "tuck_adv_pull", name: "tuck advance pull ups", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "t_adv_touch", name: "Tuck advance pull up to touch", info: "RIR1 | S:4 | Des: 3m/5m", sets: 4, unit: "reps" },
        { id: "t_front_hold", name: "Touch front hold (banda fina)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "seg" }
      ],
      "2": [
        { id: "p_ultrawide", name: "Pull up ultrawide (banda fina)", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "t_ultrawide", name: "Touch ultra wide (banda fina)", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "p_touch_med", name: "Pull up to touch wide (banda media)", info: "RIR1 | S:4 | Des: 3m/5m", sets: 4, unit: "reps" },
        { id: "t_adv_pull2", name: "tuck advance pull ups", info: "RIR1 | S:4 | Des: 4m/5m", sets: 4, unit: "reps" },
        { id: "t_adv_touch2", name: "Tuck advance pull up to touch", info: "RIR1 | S:4 | Des: 3m/5m", sets: 4, unit: "reps" }
      ]
    }
  },
  "4": {
    name: "Semana 4 - SUPERCOMPENSACIÓN (FL)",
    dias: {
      "1": [
        { id: "f_pullups", name: "Front pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "p_touch_ultra", name: "Pull ups to touch (banda ultra/fina)", info: "RIR1 | S:2 | Des: 4m/5m", sets: 2, unit: "reps" },
        { id: "tuck_adv_pull", name: "tuck advance pull ups", info: "RIR1 | S:2 | Des: 4m/5m", sets: 2, unit: "reps" },
        { id: "t_adv_touch", name: "Tuck advance pull up to touch", info: "RIR1 | S:2 | Des: 3m/5m", sets: 2, unit: "reps" },
        { id: "t_front_hold", name: "Touch front hold (banda fina)", info: "RIR1 | S:3 | Des: 3m/5m", sets: 3, unit: "seg" }
      ],
      "2": [
        { id: "hold_ultra", name: "hold ultrawide", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "seg" },
        { id: "t_ultrawide", name: "Touch ultra wide (banda media)", info: "RIR1 | S:2 | Des: 4m/5m", sets: 2, unit: "seg" },
        { id: "p_touch_med", name: "Pull up to touch wide (banda media)", info: "RIR1 | S:2 | Des: 3m/5m", sets: 2, unit: "reps" },
        { id: "t_adv_pull2", name: "tuck advance pull ups", info: "RIR1 | S:2 | Des: 4m/5m", sets: 2, unit: "reps" },
        { id: "t_adv_touch2", name: "Tuck advance pull up to touch", info: "RIR1 | S:2 | Des: 3m/5m", sets: 2, unit: "reps" }
      ],
      "3": [
        { id: "f_pullups", name: "Front pull ups", info: "RIR1 | S:3 | Des: 4m/5m", sets: 3, unit: "reps" },
        { id: "p_touch_ultra", name: "Pull ups to touch (banda ultra/fina)", info: "RIR1 | S:2 | Des: 4m/5m", sets: 2, unit: "reps" },
        { id: "tuck_adv_pull", name: "tuck advance pull ups", info: "RIR1 | S:2 | Des: 4m/5m", sets: 2, unit: "reps" },
        { id: "t_adv_touch", name: "Tuck advance pull up to touch", info: "RIR1 | S:2 | Des: 3m/5m", sets: 2, unit: "reps" },
        { id: "t_front_hold", name: "Touch front hold (banda fina)", info: "RIR1 | S:2 | Des: 3m/5m", sets: 2, unit: "seg" }
      ]
    }
  }
};

const routineEl = document.getElementById("routine");
const exportBtn = document.getElementById("exportPdfBtn");
const monthlyBtn = document.getElementById("exportMonthlyBtn");

// Evento Selección de Semana
document.getElementById("weekSelect").addEventListener("change", e => {
  weekSelected = e.target.value;
  routineEl.innerHTML = "";
  renderSessionButtons();
});

function renderSessionButtons() {
  const container = document.querySelector(".session-selector");
  container.innerHTML = "";
  if (!weekSelected) return;
  const dias = Object.keys(RUTINAS[weekSelected].dias);
  dias.forEach((dia) => {
    const btn = document.createElement("button");
    btn.innerText = `Día ${dia}`;
    btn.onclick = (e) => {
      currentSession = dia;
      renderSession(e);
    };
    container.appendChild(btn);
  });
}

function renderSession(e) {
  const config = RUTINAS[weekSelected].dias[currentSession];
  const key = `week${weekSelected}_session${currentSession}`;
  const saved = JSON.parse(localStorage.getItem(key));
  const isDone = saved?.completed || false;

  document.querySelectorAll(".session-selector button").forEach(b => b.classList.remove("active-session"));
  if(e) e.target.classList.add("active-session");

  let html = `
    <div class="prep-section">
      <h3>Calentamiento y Combos</h3>
      <textarea id="warmup" placeholder="Notas de calentamiento...">${saved?.warmup||""}</textarea>
      <div class="combos-grid">
        <input type="text" id="c1" placeholder="Combo 1" value="${saved?.combos?.[0]||""}">
        <input type="text" id="c2" placeholder="Combo 2" value="${saved?.combos?.[1]||""}">
        <input type="text" id="c3" placeholder="Combo 3" value="${saved?.combos?.[2]||""}">
      </div>
    </div>
    <table><thead><tr><th>EJERCICIO</th>`;
  
  const maxSets = Math.max(...config.map(ex => ex.sets));
  for(let i=1; i<=maxSets; i++) html += `<th>S${i}</th>`;
  html += `</tr></thead><tbody>`;

  config.forEach(ex => {
    html += `<tr><td><strong>${ex.name}</strong><small>${ex.info}</small></td>`;
    for(let i=1; i<=maxSets; i++){
      if(i <= ex.sets){
        const val = saved?.exercises?.[ex.id]?.[i-1] ?? "";
        html += `<td>
          <input type="number" data-ex="${ex.id}" data-serie="${i}" value="${val}" placeholder="0">
          <span style="display:block; font-size:9px; color:#888; text-align:center;">${ex.unit}</span>
        </td>`;
      } else { html += `<td>-</td>`; }
    }
    html += `</tr>`;
  });
  html += `</tbody></table>`;

  html += `<button id="finishBtn" onclick="finishSession()">💾 GUARDAR PROGRESO</button>`;
  if(isDone) html += `<div class="locked-msg" style="color:#00ff88; border-color:#00ff88; margin-top:15px; text-align:center; padding:10px; border:1px dashed; border-radius:10px;">✓ GUARDADO: ${saved.date}</div>`;

  routineEl.innerHTML = html;
  exportBtn.style.display = "block";
}

function finishSession() {
  const exercises = {};
  document.querySelectorAll("#routine input[type='number']").forEach(i => {
    const id = i.dataset.ex;
    if(!exercises[id]) exercises[id] = [];
    exercises[id][i.dataset.serie-1] = Number(i.value) || 0;
  });

  const data = {
    completed: true,
    date: new Date().toLocaleDateString(),
    warmup: document.getElementById("warmup").value,
    combos: [document.getElementById("c1").value, document.getElementById("c2").value, document.getElementById("c3").value],
    exercises
  };

  localStorage.setItem(`week${weekSelected}_session${currentSession}`, JSON.stringify(data));
  renderSession(); 
  alert("Datos guardados en el navegador.");
}

// --- LÓGICA DE EXPORTACIÓN PDF ---

function drawHeader(doc, title, subtitle) {
    doc.setFillColor(5, 5, 5); doc.rect(0, 0, 210, 297, 'F');
    doc.setFont("helvetica", "bold"); doc.setFontSize(22); doc.setTextColor(255, 49, 49);
    doc.text(title, 105, 20, { align: "center" });
    doc.setFontSize(14); doc.setTextColor(150, 150, 150);
    doc.text(subtitle, 105, 30, { align: "center" });
    return 45;
}

// 1. REPORTE SEMANAL
exportBtn.onclick = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const configSemana = RUTINAS[weekSelected];
    let y = drawHeader(doc, "FRONT LEVER TRACKER", configSemana.name.toUpperCase());

    Object.keys(configSemana.dias).forEach(diaNum => {
        const data = JSON.parse(localStorage.getItem(`week${weekSelected}_session${diaNum}`));
        if (!data) return;

        if (y > 210) { doc.addPage(); y = drawHeader(doc, "FRONT LEVER TRACKER", configSemana.name.toUpperCase()); }

        doc.setFillColor(255, 49, 49); doc.rect(14, y, 4, 10, 'F');
        doc.setFontSize(16); doc.setTextColor(255, 255, 255);
        doc.text(`Día ${diaNum} - ${data.date}`, 22, y + 8);
        y += 15;

        // Combos en lista
        doc.setFontSize(10); doc.setTextColor(255, 49, 49);
        doc.text("PREPARACIÓN:", 14, y); y += 6;
        doc.setTextColor(200, 200, 200); doc.setFont("helvetica", "italic");
        doc.text(`Calentamiento: ${data.warmup || "---"}`, 16, y); y += 6;
        doc.text(`combo1: ${data.combos?.[0] || "---"}`, 16, y); y += 5;
        doc.text(`combo2: ${data.combos?.[1] || "---"}`, 16, y); y += 5;
        doc.text(`combo3: ${data.combos?.[2] || "---"}`, 16, y); y += 10;

        // Tabla
        doc.setFillColor(20, 20, 20); doc.rect(14, y, 182, 8, 'F');
        doc.setFontSize(9); doc.setTextColor(255, 49, 49); doc.setFont("helvetica", "bold");
        doc.text("EJERCICIO", 16, y + 5);
        doc.text("S1", 130, y + 5); doc.text("S2", 148, y + 5); doc.text("S3", 166, y + 5); doc.text("S4", 184, y + 5);
        y += 8;

        configSemana.dias[diaNum].forEach((ex, idx) => {
            if(idx % 2 === 0) { doc.setFillColor(12, 12, 12); doc.rect(14, y, 182, 10, 'F'); }
            doc.setFontSize(10); doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "normal");
            doc.text(ex.name, 16, y + 6);
            const series = data.exercises[ex.id] || [];
            doc.setTextColor(0, 255, 136);
            const u = " " + ex.unit; doc.setFontSize(8);
            doc.text(series[0] ? series[0]+u : "-", 130, y + 6);
            doc.text(series[1] ? series[1]+u : "-", 148, y + 6);
            doc.text(series[2] ? series[2]+u : "-", 166, y + 6);
            doc.text(series[3] ? series[3]+u : "-", 184, y + 6);
            y += 10;
        });
        y += 15;
    });
    doc.save(`Reporte_Semana${weekSelected}.pdf`);
};

// 2. REPORTE MENSUAL
monthlyBtn.onclick = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    let y = drawHeader(doc, "FRONT LEVER TRACKER", "REPORTE MENSUAL COMPLETO");
    let hayDatos = false;

    for (let sem = 1; sem <= 4; sem++) {
        const configSemana = RUTINAS[sem];
        let tieneContenido = false;
        Object.keys(configSemana.dias).forEach(d => { if(localStorage.getItem(`week${sem}_session${d}`)) tieneContenido = true; });

        if (!tieneContenido) continue;
        hayDatos = true;

        if (y > 230) { doc.addPage(); y = drawHeader(doc, "FRONT LEVER TRACKER", "REPORTE MENSUAL COMPLETO"); }

        doc.setFontSize(14); doc.setTextColor(255, 255, 255);
        doc.text(`> ${configSemana.name}`, 14, y); y += 10;

        Object.keys(configSemana.dias).forEach(diaNum => {
            const data = JSON.parse(localStorage.getItem(`week${sem}_session${diaNum}`));
            if (!data) return;

            if (y > 250) { doc.addPage(); y = 30; doc.setFillColor(5, 5, 5); doc.rect(0, 0, 210, 297, 'F'); }

            doc.setFontSize(10); doc.setTextColor(255, 49, 49);
            doc.text(`Día ${diaNum} (${data.date})`, 16, y); y += 6;

            configSemana.dias[diaNum].forEach(ex => {
                const series = data.exercises[ex.id] || [];
                const u = ex.unit;
                doc.setFontSize(8); doc.setTextColor(200, 200, 200);
                doc.text(ex.name, 20, y);
                doc.setTextColor(0, 255, 136);
                const marks = `${series[0]||0}${u} | ${series[1]||0}${u} | ${series[2]||0}${u} | ${series[3]||0}${u}`;
                doc.text(marks, 130, y);
                y += 5;
            });
            y += 5;
        });
        y += 10;
    }

    if(!hayDatos) return alert("No hay entrenamientos guardados para generar un reporte mensual.");
    doc.save("Reporte_Mensual_FL.pdf");
};