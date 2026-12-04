// FIRST LAMP
function kydhsaklar1(params) {
  let lampu1 = document.getElementById("lampu1");

  if (params == "on") {
    lampu1.src = "assets/images/onorange.gif";
  }
  if (params == "off") {
    lampu1.src = "assets/images/off.gif";
  }
  return lampu1;
}

// LAMP NUMBER TWO
function kydhsaklar2(params) {
  let lampu2 = document.getElementById("lampu2");

  if (params == "on") {
    lampu2.src = "assets/images/ongreen.gif";
  }
  if (params == "off") {
    lampu2.src = "assets/images/off.gif";
  }
  return lampu2;
}

// LAMP NUMBER THREE
function kydhsaklar3(params) {
  let lampu3 = document.getElementById("lampu3");

  if (params == "on") {
    lampu3.src = "assets/images/onpurple.gif";
  }
  if (params == "off") {
    lampu3.src = "assets/images/off.gif";
  }
  return lampu3;
}