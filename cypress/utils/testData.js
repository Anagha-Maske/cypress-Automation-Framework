function generateUniqueEmail(){
    return `anagha_${Date.now()}@gmail.com`;
}
function generateUniqueName(){
    return `ana${Date.now()}`
}
function generateUniqueNumber(){
    return `000${Date.now()}`
}
function generateRandomNumber(){
    return Math.floor(Math.random()*100000)
}

module.exports={
    generateUniqueEmail,
    generateUniqueName,
    generateRandomNumber,
    generateUniqueNumber
}