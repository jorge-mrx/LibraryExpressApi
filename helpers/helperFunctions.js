export function findHighestId(array) {
    let highestId = 0
    array.map((el) => {
        if(highestId < el.id) {
            highestId = el.id
        }
    });
    return highestId
}