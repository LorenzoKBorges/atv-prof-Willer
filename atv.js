
const logsDeAcesso = [
    { usuario: "admin", status: "sucesso" },
    { usuario: "willer_barros_senai", status: "erro" },
    { usuario: "arthur_basilio_senai", status: "erro" },
    { usuario: "neymar junior", status: "erro" },
    { usuario: "kallany_gretchen_senai", status: "sucesso" }
];

let erros = 0

for(let i = 0; i<5; i++){
    if(logsDeAcesso[i].status === "sucesso"){
        console.log("login correto")
    }else{
        console.log("login incorreto")
        erros = erros + 1
    }

}


if(erros > 2){
    console.log("Alerta de Segurança")
    console.log("a quantidade de erros foi : ",erros)
}else{
    console.log("Erros menor ou igual que 2")
}
