function moins(id) {
  const q = document.getElementById(id);
  if (Number(q.value) > 0) {
    q.value = Number(q.value) - 1;
  }
}
function plus(id) {
  const q = document.getElementById(id);
  if (Number(q.value) < 9) {
    q.value = Number(q.value) + 1;
  }
}

function verif() {
  pseu = document.getElementById("pseudo").value;
  if (pseu.length == 0 || !alphanum(pseu)) {
    alert("verifier le pseudo");
    return false;
  }
  email = document.getElementById("email").value;
  let ch2 = email.toUpperCase();
  if ("A" > ch2[0] || ch2[0] > "Z") {
    alert("erreur mail 1");
    return false;
  }
  if (email.length == 0 || !isemail(email)) {
    alert("merci de verifier votre email ");
    return false;
  }
  let rad = document.getElementsByName("1");
  let test = false;
  for (let i = 0; i < rad.length; i++) {
    if (rad[i].checked == true) {
      test = true;
    }
  }
  if (test == false) {
    alert("il faux choissir une periode");
    return false;
  }
  let sel = document.getElementById("select");
  if (sel.selectedIndex == 0) {
    alert("il faux choissir un offre");
    return false;
  }
  let cb1 = document.getElementById("chk1").checked;
  let cb2 = document.getElementById("chk2").checked;
  if (!cb1 && !cb2) {
    alert("il faux choissir une option");
    return;
  }
  let mp = document.getElementById("password").value;
  if (mp.length != 8) {
    alert("verifier votre mot de passe");
    return false;
  }
  let maj = 0;
  let min = 0;
  let charsp = 0;
  let num = 0;
  for (let i = 0; i < mp.length; i++) {
    if (mp[i] >= "0" && mp[i] <= "9") num++;
    if (mp[i] >= "A" && mp[i] <= "Z") maj++;
    if (mp[i] >= "a" || mp[i] <= "z") min++;
    if ('&=*$^°.()""£-_'.indexOf(mp[i]) != -1) charsp++;
  }
  if (maj * min * charsp * num == 0) {
    alert("il faux avoir");
  }
  let qt = document.getElementById("q1").value;
  let qt2 = document.getElementById("q2").value;
  if (qt == 0 && qt2 == 0) {
    alert("traktr ");
  }
}
function alphanum(ch = "") {
  ch2 = ch.toUpperCase();
  d = "AZERTYUIOPQSDFGHJKLMWXCVBN1230456789";
  for (let i = 0; i < ch2.length; i++) {
    if (d.indexOf(ch2[i]) == -1) {
      return false;
    }
  }
  return true;
}
function isemail(ch = "") {
  ch2 = ch.toUpperCase();
  if (ch.indexOf(".") == -1 || ch.indexOf("@") == -1) {
    return false;
  }
  let lench1 = ch.indexOf("@") - 1;
  let lench2 = ch.indexOf(".") - ch.indexOf("@") - 1;
  let lench3 = ch.length - ch.indexOf(".") - 1;
  if (lench1 < 2 || lench2 < 2 || lench3 < 2 || lench3 > 4) {
    return false;
  }

  return true;
}
function inidate() {
  const date = new Date();
  document.getElementById("yyyy").value = date.getFullYear();
  document.getElementById("mm").value = 1 + date.getMonth;
  document.getElementById("jj").value = date.getDate();
}
