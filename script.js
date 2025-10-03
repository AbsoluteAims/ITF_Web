const myinput = document.getElementById("myinput")
const inputacc = document.getElementById("inputacc")
const inputcash = document.getElementById("inputcash")
const textarea = document.getElementById("textarea")

function change() {
    inputacc.value = Number(inputacc.value)
    inputcash.value = Number(inputcash.value)
    window.alert(inputcash)
}