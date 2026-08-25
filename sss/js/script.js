const SERVER_IP = '';

async function updatePlayerCount() {
    const playerCountElement = document.getElementById('player-count');
    

    if (!playerCountElement) return;

    try {
        const response = await fetch(`https://api.mcsrvstat.us/2/${SERVER_IP}`);
        
        if (!response.ok) throw new Error('Błąd sieci');
        
        const data = await response.json();

        if (data.online === true) {
            playerCountElement.innerText = data.players.online;
            console.log(`Pobrano liczbę graczy: ${data.players.online}`);
        } else {
            playerCountElement.innerText = "0";
            console.warn("Serwer jest offline wg API");
        }
    } catch (error) {
        console.error("Błąd API:", error);
        playerCountElement.innerText = "0";
    }
}


document.addEventListener('DOMContentLoaded', () => {
    updatePlayerCount();
    

    setInterval(updatePlayerCount, 30000);
});

let docTitle = document.title;

window.addEventListener("blur", () => {
    document.title = "Juz nas opuszcasz? :(";
});

window.addEventListener("focus", () => {
    document.title = docTitle;
});