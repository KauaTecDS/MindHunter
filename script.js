/* =====================================================
   MINDHUNTER
   SCRIPT.JS
   ===================================================== */


/* =====================================================
   DATABASE DE PERSONAGENS
   ===================================================== */

const characters = [

    {
        id: 1,
        name: "Ed Kemper",
        type: "serial",
        role: "ASSASSINO SERIAL",
        status: "DETIDO",
        cases: "08+",
        initial: "E",

        // COLOQUE O LINK DA FOTO AQUI
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWsHo3KuoYpIpDkrqzvfmdoUnTdurQbwSfP9hqIy8RDA&s=10",

        description:
            "Um dos entrevistados mais importantes para os agentes da Unidade de Ciência Comportamental. Conhecido por sua inteligência, capacidade de comunicação e pelos crimes violentos cometidos.",

        crimes: [
            "Homicídios",
            "Assassinatos de familiares",
            "Assassinatos de estudantes",
            "Crimes contra vítimas femininas"
        ]
    },


    {
        id: 2,
        name: "David Berkowitz",
        type: "serial",
        role: "ASSASSINO SERIAL",
        status: "DETIDO",
        cases: "06",
        initial: "D",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPLeY8jVsO5Twt_eKBTngpFCLkZN5Xvs6IYfXT86O2Nw&s",

        description:
            "Conhecido pela imprensa como Son of Sam, Berkowitz se tornou um dos casos estudados durante o desenvolvimento das técnicas de investigação comportamental.",

        crimes: [
            "Homicídios",
            "Ataques com arma de fogo",
            "Perseguição de vítimas"
        ]
    },


    {
        id: 3,
        name: "Jerry Brudos",
        type: "serial",
        role: "ASSASSINO SERIAL",
        status: "DETIDO",
        cases: "04",
        initial: "J",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiCoJAGeEO3T6Iq6Y-VQ2BlGRWxiYE-M3S6JuYJ_QfUg&s",

        description:
            "Criminoso entrevistado durante as primeiras investigações comportamentais. Seu caso apresentava características extremamente particulares.",

        crimes: [
            "Homicídios",
            "Sequestro",
            "Violência contra vítimas"
        ]
    },


    {
        id: 4,
        name: "Richard Speck",
        type: "serial",
        role: "ASSASSINO",
        status: "DETIDO",
        cases: "08",
        initial: "R",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw0Ktc75_OZyptvnebPGBSBzb-5hHqccs0VdSfLZrDXw&s",

        description:
            "Responsável por um dos casos mais conhecidos estudados pelos investigadores interessados em comportamento criminal.",

        crimes: [
            "Homicídio múltiplo",
            "Invasão",
            "Violência contra vítimas"
        ]
    },


    {
        id: 5,
        name: "Holden Ford",
        type: "fictional",
        role: "AGENTE FBI",
        status: "ATIVO",
        cases: "—",
        initial: "H",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_l3N0A4AdChBKaz5En9xVvxaa8Nx1kPc0z_fxtz_kWA&s=10",

        description:
            "Personagem fictício da série e um dos agentes responsáveis pelo desenvolvimento das entrevistas com criminosos.",

        crimes: [
            "Nenhum registro criminal"
        ]
    },


    {
        id: 6,
        name: "Bill Tench",
        type: "fictional",
        role: "AGENTE FBI",
        status: "ATIVO",
        cases: "—",
        initial: "B",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAL6XCU5-m8VeSC_0KQC2txWUHr_gEcYoq2cPznkF9YQ&s=10",

        description:
            "Agente experiente que participa da construção da Unidade de Ciência Comportamental e das entrevistas com criminosos.",

        crimes: [
            "Nenhum registro criminal"
        ]
    },


    {
        id: 7,
        name: "Wendy Carr",
        type: "fictional",
        role: "PSICÓLOGA",
        status: "ATIVO",
        cases: "—",
        initial: "W",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHGl5VU51tkUK_l19bAyFFZV2Tfgcu0A5hDVgFcLZbAg&s=10",

        description:
            "Consultora da unidade responsável por contribuir para a análise científica e comportamental dos casos.",

        crimes: [
            "Nenhum registro criminal"
        ]
    },


    {
        id: 8,
        name: "Edmund Kemper",
        type: "serial",
        role: "ASSASSINO SERIAL",
        status: "DETIDO",
        cases: "10+",
        initial: "K",

        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWsHo3KuoYpIpDkrqzvfmdoUnTdurQbwSfP9hqIy8RDA&s=10",

        description:
            "Arquivo complementar referente ao caso de Edmund Kemper e às entrevistas realizadas durante o desenvolvimento das técnicas de profiling.",

        crimes: [
            "Homicídios",
            "Assassinatos familiares",
            "Assassinatos em série"
        ]
    }

];


/* =====================================================
   LIVROS
   ===================================================== */

const books = [

    {
        number: "01",
        title: "Mindhunter",
        author: "John E. Douglas & Mark Olshaker",
        description:
            "Obra que apresenta experiências de John Douglas durante sua carreira no FBI e o desenvolvimento do profiling criminal."
    },

    {
        number: "02",
        title: "The Anatomy of Motive",
        author: "John E. Douglas & Mark Olshaker",
        description:
            "Investigação sobre os motivos por trás de crimes violentos e como eles podem ajudar na compreensão de criminosos."
    },

    {
        number: "03",
        title: "Whoever Fights Monsters",
        author: "Robert K. Ressler & Tom Shachtman",
        description:
            "Relatos sobre entrevistas com criminosos violentos e o desenvolvimento das técnicas de investigação comportamental."
    },

    {
        number: "04",
        title: "Journey Into Darkness",
        author: "John E. Douglas",
        description:
            "Uma análise de casos e experiências relacionadas à investigação de criminosos violentos."
    },

    {
        number: "05",
        title: "Sexual Homicide",
        author: "Robert K. Ressler e colaboradores",
        description:
            "Estudo histórico sobre homicídios sexuais e padrões utilizados na investigação comportamental."
    },

    {
        number: "06",
        title: "Crime Classification Manual",
        author: "Douglas, Burgess & Burgess",
        description:
            "Material relacionado à classificação e análise de crimes violentos."
    }

];


/* =====================================================
   ELEMENTOS
   ===================================================== */

const charactersGrid =
    document.getElementById("charactersGrid");

const booksGrid =
    document.getElementById("booksGrid");

const searchInput =
    document.getElementById("searchInput");

const filterSelect =
    document.getElementById("filterSelect");

const profilePanel =
    document.getElementById("profilePanel");

const closeProfile =
    document.getElementById("closeProfile");


/* =====================================================
   RENDER PERSONAGENS
   ===================================================== */

function renderCharacters(list) {

    charactersGrid.innerHTML = "";

    if (list.length === 0) {

        charactersGrid.innerHTML = `
            <div style="
                grid-column: 1/-1;
                padding: 60px;
                text-align: center;
                color: #77716a;
            ">
                NENHUM ARQUIVO ENCONTRADO.
            </div>
        `;

        return;
    }


    list.forEach((character, index) => {

        const card = document.createElement("article");

        card.className = "character-card";


        /*
         * SE EXISTIR UMA IMAGEM,
         * MOSTRA A IMAGEM.
         *
         * SE NÃO EXISTIR,
         * MOSTRA A LETRA DO PERSONAGEM.
         */

        const imageContent = character.image &&
            character.image !== "COLE_O_LINK_DA_IMAGEM_AQUI"

            ? `
                <img
                    src="${character.image}"
                    alt="Foto de ${character.name}"
                    loading="lazy"
                >
              `

            : character.initial;


        card.innerHTML = `

            <span class="card-number">
                FILE ${String(index + 1).padStart(2, "0")}
            </span>


            <div class="card-image">

                ${imageContent}

            </div>


            <div class="card-info">

                <h3>
                    ${character.name}
                </h3>

                <p>
                    ${character.role}
                </p>

                <span class="card-tag">
                    ABRIR ARQUIVO
                </span>

            </div>

        `;


        card.addEventListener("click", () => {

            openProfile(character);

        });


        charactersGrid.appendChild(card);

    });

}


/* =====================================================
   ABRIR PERFIL
   ===================================================== */

function openProfile(character) {

    document.getElementById("profileName").textContent =
        character.name;


    document.getElementById("profileDescription").textContent =
        character.description;


    document.getElementById("profileStatus").textContent =
        character.status;


    document.getElementById("profileType").textContent =
        character.role;


    document.getElementById("profileCases").textContent =
        character.cases;


    /*
     * IMAGEM DO PAINEL INDIVIDUAL
     */

    const profileInitial =
        document.getElementById("profileInitial");


    if (
        character.image &&
        character.image !== "COLE_O_LINK_DA_IMAGEM_AQUI"
    ) {

        profileInitial.innerHTML = `
            <img
                src="${character.image}"
                alt="Foto de ${character.name}"
            >
        `;

    } else {

        profileInitial.textContent =
            character.initial;

    }


    /*
     * CRIMES
     */

    const crimesList =
        document.getElementById("profileCrimes");


    crimesList.innerHTML = "";


    character.crimes.forEach(crime => {

        const li =
            document.createElement("li");


        li.textContent =
            `— ${crime}`;


        crimesList.appendChild(li);

    });


    /*
     * ABRIR PAINEL
     */

    profilePanel.classList.add("active");

    document.body.style.overflow = "hidden";

}


/* =====================================================
   FECHAR PERFIL
   ===================================================== */

function closeProfilePanel() {

    profilePanel.classList.remove("active");

    document.body.style.overflow = "";

}


closeProfile.addEventListener(
    "click",
    closeProfilePanel
);


/* =====================================================
   FILTRO E PESQUISA
   ===================================================== */

function filterCharacters() {

    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    const filter =
        filterSelect.value;


    const filtered =
        characters.filter(character => {

            const matchesSearch =
                character.name
                    .toLowerCase()
                    .includes(search);


            const matchesFilter =
                filter === "all" ||
                character.type === filter;


            return (
                matchesSearch &&
                matchesFilter
            );

        });


    renderCharacters(filtered);

}


searchInput.addEventListener(
    "input",
    filterCharacters
);


filterSelect.addEventListener(
    "change",
    filterCharacters
);


/* =====================================================
   RENDER LIVROS
   ===================================================== */

function renderBooks() {

    booksGrid.innerHTML = "";


    books.forEach(book => {

        const element =
            document.createElement("article");


        element.className =
            "book";


        element.innerHTML = `

            <span class="book-number">
                FILE ${book.number}
            </span>


            <h3>
                ${book.title}
            </h3>


            <p>
                ${book.description}
            </p>


            <span class="book-author">
                ${book.author}
            </span>

        `;


        booksGrid.appendChild(element);

    });

}


/* =====================================================
   NOME DO USUÁRIO
   ===================================================== */

const userName =
    document.getElementById("userName");


const saveName =
    document.getElementById("saveName");


const welcomeMessage =
    document.getElementById("welcomeMessage");


function saveUserName() {

    const name =
        userName.value.trim();


    if (!name) {

        welcomeMessage.textContent =
            "ERRO: DIGITE UM NOME PARA CONTINUAR.";

        return;

    }


    localStorage.setItem(
        "mindhunterUser",
        name
    );


    welcomeMessage.textContent =
        `ACESSO AUTORIZADO, ${name.toUpperCase()}.`;


    userName.value = "";

}


saveName.addEventListener(
    "click",
    saveUserName
);


userName.addEventListener(
    "keypress",
    event => {

        if (event.key === "Enter") {

            saveUserName();

        }

    }
);


/* =====================================================
   CARREGAR NOME SALVO
   ===================================================== */

function loadUser() {

    const savedName =
        localStorage.getItem(
            "mindhunterUser"
        );


    if (savedName) {

        welcomeMessage.textContent =
            `ÚLTIMO ACESSO: ${savedName.toUpperCase()}.`;

    }

}


/* =====================================================
   ANIMAÇÃO DOS NÚMEROS
   ===================================================== */

function animateNumbers() {

    const numbers =
        document.querySelectorAll(
            ".stat-number"
        );


    numbers.forEach(number => {

        const target =
            Number(
                number.dataset.number
            );


        let current = 0;


        const increment =
            Math.max(
                1,
                Math.ceil(target / 50)
            );


        const timer =
            setInterval(() => {

                current += increment;


                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }


                number.textContent =
                    String(current)
                        .padStart(2, "0");

            }, 25);

    });

}


/* =====================================================
   ESC FECHA O PAINEL
   ===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeProfilePanel();

        }

    }
);


/* =====================================================
   INICIALIZAÇÃO
   ===================================================== */

renderCharacters(characters);

renderBooks();

loadUser();


setTimeout(() => {

    animateNumbers();

}, 3200);