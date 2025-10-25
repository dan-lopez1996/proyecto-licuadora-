var estadolicuadora = "apagada";
var sonidoLicuadora = document.getElementById("blender-sound");
var botonLicuadora = document.getElementById("blender-button-sound");
var licuadora = document.getElementById("blender");

function controlarLicuadora() {
  if (estadolicuadora === "apagada") {
    estadolicuadora = "encendido";
    vibracionMotor();
    licuadora.classList.add("active");
  } else {
    estadolicuadora = "apagada";
    vibracionMotor();
    licuadora.classList.remove("active");
  }
}

function vibracionMotor() {
  if (sonidoLicuadora.paused) {
    botonLicuadora.play();
    sonidoLicuadora.play();
  } else {
    botonLicuadora.play();
    sonidoLicuadora.pause();
    sonidoLicuadora.currentTime = 0;
  }
}




