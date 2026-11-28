import type { System } from '$lib/system/class';
import { Creature } from '$lib/cards/class/creature';

export class GobelinFou extends Creature {
    name = "Gobelin fou";

    constructor(system: System) {
        super(system);

        this.init([["Or", 5], ["Feu", 5]]);

        this.initFamily(["Gobelin"]);

        this.stat("Constitution").init(3);
        this.stat("Force").init(10);

        this.addText("Quand meulé : Se place sur le terrain.");
    };

    millEffect = () => {
        this.second_life = true;
        this.move("Terrain");
    };
};