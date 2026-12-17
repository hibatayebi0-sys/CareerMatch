
function startQuiz() {
  document.getElementById("quiz").innerHTML = `
    <h2>Découvrons votre personnalité 💜</h2>
    <p>Quel est votre type de personnalité MBTI ?</p>
    <select id="personality">
      <option value="">Choisir</option>
      <option>INTJ</option>
      <option>INTP</option>
      <option>ENTJ</option>
      <option>ENTP</option>
      <option>INFJ</option>
      <option>INFP</option>
      <option>ENFJ</option>
      <option>ENFP</option>
      <option>ISTJ</option>
      <option>ISFJ</option>
      <option>ESTJ</option>
      <option>ESFJ</option>
      <option>ISTP</option>
      <option>ISFP</option>
      <option>ESTP</option>
      <option>ESFP</option>
    </select>
    <p>Votre matière préférée ?</p>
    <input id="subject" placeholder="Ex: Mathématiques">
    <p>Votre loisir préféré ?</p>
    <input id="hobby" placeholder="Ex: Photographie">
    <br><br>
    <button onclick="analyze()">Analyser</button>
  `;
}

function analyze() {
  const personality = document.getElementById("personality").value;
  const subject = document.getElementById("subject").value;
  const hobby = document.getElementById("hobby").value;

  if (!personality || !subject || !hobby) {
    alert("Veuillez remplir toutes les réponses.");
    return;
  }

  document.getElementById("quiz").innerHTML = `
    <h2>Merci pour vos réponses 💜</h2>
    <p>Personnalité : ${personality}</p>
    <p>Matière : ${subject}</p>
    <p>Loisir : ${hobby}</p>
    <p>Votre profil a été enregistré pour cette session.</p>
  `;
}
