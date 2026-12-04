/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    let leftSide = 0
    let rightSide = s.length-1
    while(leftSide<=rightSide)
    {
        if(s[leftSide] === s[rightSide])
        {
            return leftSide
        }
        leftSide++;
        rightSide--;
    }
    return -1
};
