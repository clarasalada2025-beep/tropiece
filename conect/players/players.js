
const players = new Map();

function addPlayer(socket, name, roomCode) {
    const player = {
        id: crypto.randomUUID(),
        name: String(name || "Jogador").slice(0, 12),
        roomCode,
        connected: true
    };

    players.set(player.id, player);

    socket.send(JSON.stringify({
        type: "player_joined",
        player
    }));

    return player;
}

function removePlayer(id) {
    players.delete(id);
}

function getPlayers(roomCode) {
    return [...players.values()].filter(
        player => player.roomCode === roomCode
    );
}

module.exports = {
    players,
    addPlayer,
    removePlayer,
    getPlayers
};
