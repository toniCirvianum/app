const indexData = [
    { id: 'titol1', text: "presentació marc normatiu llei educació lec autonomia versió 6.0" },
    { id: 'titol2', text: "pec projecte educatiu missió visió valors identitat" },
    { id: 'titol3', text: "estructura òrgans govern direcció consell escolar claustre departaments ikigai" },
    { id: 'titol4', text: "gestió centre avaluació exàmens recuperació faltes assistència ieduca" },
    { id: 'titol5', text: "convivència disciplina mòbils sancions expulsió faltes lleus greus assetjament bullying mediació" },
    { id: 'titol6', text: "comunitat educativa drets deures famílies professorat alumnat afa" },
    { id: 'titol7', text: "funcionament diari guàrdies pati vaga neteja horaris" },
    { id: 'annex2', text: "normativa mòbils telèfons intel·ligents smartwatches eso prohibició" },
    { id: 'annex4', text: "treball de recerca tr batxillerat renúncia convocatòria octubre" }
];

function executarCerca() {
    const q = document.getElementById('inputCerca').value.toLowerCase();
    const resultats = indexData.filter(i => i.text.includes(q));
    const visor = document.getElementById('visor');
    
    if (resultats.length === 0) {
        visor.innerHTML = "<p class='p-10 text-center text-red-500'>No s'ha trobat cap secció amb aquesta paraula.</p>";
        return;
    }

    visor.innerHTML = "<h2 class='text-xl font-bold mb-4'>Seccions trobades:</h2>";
    resultats.forEach(res => {
        visor.innerHTML += `
            <div onclick="carregarTitol('${res.id}')" class="p-4 mb-2 border rounded cursor-pointer hover:bg-blue-50">
                <h3 class="font-bold text-blue-700 uppercase">${res.id}</h3>
                <p class="text-sm text-gray-500 italic">Prem per obrir aquest apartat.</p>
            </div>`;
    });
}