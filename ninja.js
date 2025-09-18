var ninja1 = {
    name: "Ninja1",
    hp: 100,
    strength: 15,
    attack: function() {
        return Math.floor(Math.random() * this.strength + 1);
    }
};

var ninja2 = {
    name: "Ninja2",
    hp: 150,
    strength: 10,
    attack: function() {
        return Math.floor(Math.random() * this.strength + 1);
    }
};

// Fight function with callback
function fight(n1, n2, callback) {
    const rounds = 10;

    for (let i = 1; i <= rounds; i++) {
        if (n1.hp <= 0 || n2.hp <= 0) break;

        const n1Damage = n1.attack();
        const n2Damage = n2.attack();

        if (callback) callback(i, n1, n2, n1Damage, n2Damage);
    }

    
    if (n1.hp <= 0 && n2.hp <= 0) {
        console.log("It's a Draw!!");
    } else if (n1.hp <= 0) {
        console.log(n2.name + " Wins!!");
    } else if (n2.hp <= 0) {
        console.log(n1.name + " Wins!!");
    } else if (n1.hp > n2.hp) {
        console.log(n1.name + " Wins!!");
    } else if (n2.hp > n1.hp) {
        console.log(n2.name + " Wins!!");
    } else {
        console.log("Ends");
    }
}

// Callback function for logging each round
function logRound(round, n1, n2, n1Damage, n2Damage) {
    console.log("===Round " + round + "===");


    // Ninja1 attacks Ninja2
    console.log(n1.name + " attacks " + n2.name + " and does a damage of " + n1Damage + "!");
    // Show HP at the start of the round
    console.log(n1.name + " health: " + n1.hp + ". " + n2.name + " health: " + n2.hp);
    n2.hp -= n1Damage;
    // Ninja2 attacks Ninja1
    console.log(n2.name + " attacks " + n1.name + " and does a damage of " + n2Damage + "!");
    n1.hp -= n2Damage;
 // Show HP after attacks
    console.log(n1.name + " health: " + n1.hp + ". " + n2.name + " health: " + n2.hp);
    

   
    console.log(""); 
}

fight(ninja1, ninja2, logRound);
