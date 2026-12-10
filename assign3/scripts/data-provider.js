const path = require("path");
const fs = require("fs"); 

function loadFiles(fileNames){
    const jsonPath = path.join(__dirname, '../data', fileNames);
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    const parsedData = JSON.parse(jsonData);
    return parsedData
}

const artists = loadFiles("artists.json");
const galleries = loadFiles("galleries.json");
const paintings = loadFiles("paintings-nested.json")


module.exports = {
    artists: artists,
    galleries: galleries,
    paintingsNested: paintings
}