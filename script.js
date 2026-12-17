
let careers = [];

async function startQuiz() {
  try {
    const response = await fetch("careers.json");
    careers = await response.json();

    document.getElementById("quiz").innerHTML = `
      <h2>Découvrons votre profil 💜</h2>

      <p>Votre personnalité MBTI :</p>
      <select id="personality">
        <option value="">Choisir</option>
        ${["INTJ","INTP","ENTJ","ENTP","INFJ","INFP","ENFJ","ENFP","ISTJ","ISFJ","ESTJ","ESFJ","ISTP","ISFP","ESTP","ESFP"].map(x => `<option>${x}</option>`).join("")}
      </select>

      <p>Votre matière préférée :</p>
      <input id="subject" placeholder="Ex: Mathématiques">

      <p>Votre loisir préféré :</p>
      <input id="hobby" placeholder="Ex: Photographie">

      <br><br>
      <button onclick="analyze()">Analyser mon profil</button>
    `;
  } catch (error) {
    document.getElementById("quiz").innerHTML =
      "Erreur de chargement des métiers.";
  }
}

function analyze() {
  const personality = document.getElementById("personality").value;
  const subject = document.getElementById("subject").value.trim();
  const hobby = document.getElementById("hobby").value.trim();

  if (!personality || !subject || !hobby) {
    alert("Veuillez remplir toutes les réponses.");
    return;
  }

  const results = careers.map(career => {
    let score = 0;

    if (career.personality.includes(personality)) score += 50;

    if (career.subjects.some(x =>
      x.toLowerCase() === subject.toLowerCase()
    )) score += 30;

    if (career.hobbies.some(x =>
      x.toLowerCase() === hobby.toLowerCase()
    )) score += 20;

    return {
      ...career,
      score
    };
  });

  results.sort((a, b) => b.score - a.score);

  const best = results.slice(0, 3);

  document.getElementById("quiz").innerHTML = `
    <h2>Vos métiers recommandés 💜</h2>
    ${best.map(career => `
      <div class="career">
        <h3>${career.name}</h3>
        <p>Compatibilité : ${career.score}%</p>
      </div>
    `).join("")}

    <h3>Quel métier souhaitez-vous exercer ?</h3>
    <input id="desiredCareer" placeholder="Votre métier préféré">

    <br><br>
    <button onclick="saveChoice()">Enregistrer mon choix</button>
  `;
}

function saveChoice() {
  const choice = document.getElementById("desiredCareer").value.trim();

  if (!choice) {
    alert("Veuillez saisir votre métier préféré.");
    return;
  }

  const previous = JSON.parse(
    localStorage.getItem("careerChoices") || "[]"
  );

  previous.push({
    desiredCareer: choice,
    date: new Date().toISOString()
  });

  localStorage.setItem("careerChoices", JSON.stringify(previous));

  document.getElementById("quiz").innerHTML =
    "<h2>Merci pour votre participation 💜</h2>";
}
