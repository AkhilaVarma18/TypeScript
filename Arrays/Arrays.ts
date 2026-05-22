export function averageScore (ratings: number[]) {
    let sum = 0;
    let average = 0;
    if (ratings.length == 0) {
        return 0;
    }
    for (let i = 0; i < ratings.length; i++) {
        sum += ratings[i];
    }
    average = sum / ratings.length;
    return average;
}
console.log(averageScore([4, 5, 3, 4])); // Output: 4.2