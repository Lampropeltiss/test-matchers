import { orderByHp } from "../game";

test.each([
    [
        [
            { name: 'мечник', health: 10 },
            { name: 'маг', health: 100 },
            { name: 'лучник', health: 80 },
        ],
        [
            { name: 'маг', health: 100 },
            { name: 'лучник', health: 80 },
            { name: 'мечник', health: 10 },
        ]
    ],
    [
        [
            { name: 'астролог', health: 80 },
            { name: 'бродяга', health: 5 },
            { name: 'самурай', health: 99 },
            { name: 'воин', health: 45 },
            { name: 'пророк', health: 77 },
            { name: 'герой', health: 55 },
            { name: 'мерзавец', health: 100 },
        ],
        [
            { name: 'мерзавец', health: 100 },
            { name: 'самурай', health: 99 },
            { name: 'астролог', health: 80 },
            { name: 'пророк', health: 77 },
            { name: 'герой', health: 55 },
            { name: 'воин', health: 45 },
            { name: 'бродяга', health: 5 }
        ],
    ]
])('should order heros by HP from max to min',
    (heros, expected) => {
        const result = orderByHp(heros);
        expect(result).toEqual(expected);
    })