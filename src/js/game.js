export function orderByHp(heros) {
    return heros.sort((a, b) => b.health - a.health);
}