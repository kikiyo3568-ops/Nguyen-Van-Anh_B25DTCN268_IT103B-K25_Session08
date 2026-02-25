const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

// Yêu cầu 1: In ra danh sách cầu thủ theo định dạng: ["Nguyen Van A (FW): 10 bàn thắng"]

const viewListSquad = (squads) => {
    const newSquads = squads.map((element) => {
        Destructuring
        const [name, goals, ]
        console.log("name: ", element[0]);
        console.log("goals: ", element[1]);
        console.log("position: ", element[2]);
        `${element[0]} (${element[2]}): ${element[1]} bàn thắng`;
        return `${element[0]} (${element[2]}): ${element[1]} bàn thắng`;
    });

    return newSquads;
};

console.log("Danh sách cầu thủ: ", viewListSquad(squads));

// Chức năng 2: Tìm kiếm cầu thủ (Sử dụng find)
const findPlayer = (squads, name) => {
    const resultSearch = squads.find((element) => {
        const playerName = element[0];

        if (playerName.toUpperCase() === name.toUpperCase()){
            return `${element[0]} (${element[2]}): ${element[1]} bàn thắng`;
        }2
        console.log("playerName: ", playerName);
    });
};

findPlayer("Nguyen Van A");
