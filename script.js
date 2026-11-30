# Query: 
# ContextLines: 1

async function carregarFuncionarios() {

    const response =
        await fetch("funcionarios.csv");

    const texto =
        await response.text();

    const linhas =
        texto.split("\n").slice(1);

    const funcionarios = linhas.map(linha => {

        const [nome,cargo,foto] =
        linha.trim().split(",");

        return {
            nome,
            cargo,
            foto
        };

    });

    iniciarCarrossel(funcionarios);
}

function iniciarCarrossel(lista){

    let indice = 0;

    const slide =
        document.querySelector(".slide");

    const nome =
        document.getElementById("nome");

    const cargo =
        document.getElementById("cargo");

    const photo =
        document.querySelector(".photo");

    function exibir(){

        const funcionario =
            lista[indice];

        nome.textContent =
            funcionario.nome;

        cargo.textContent =
            funcionario.cargo;

        photo.style.backgroundImage =
            `url(fotos/${funcionario.foto})`;

    }

    exibir();

    slide.classList.add("slide-enter");

    setInterval(() => {

        slide.classList.remove("slide-enter");

        slide.classList.add("slide-exit");

        setTimeout(() => {

            indice++;

            if(indice >= lista.length){

                indice = 0;

            }

            exibir();

            slide.classList.remove("slide-exit");

            slide.classList.add("slide-enter");

        },1000);

    },5000);

}

carregarFuncionarios();