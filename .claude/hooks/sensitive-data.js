function findSensitiveData(text){
    const found = [];
    const regex = /\b[A-Z][A-Z0-9]{8}\b/;
    if(regex.test(text)){
        found.push('passport');
    }
    return found;
}

module.exports={findSensitiveData};