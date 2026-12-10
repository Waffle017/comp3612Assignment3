const express = require('express');
const app = express();

const dataProvider = require('./scripts/data-provider');
const {artists} = dataProvider


const artistRouter = require('./scripts/artists-router.js')
artistRouter.handleAllArtists(artists, app);
artistRouter.handleArtistsCountry(artists, app);


let port = process.env.PORT || 8080;
app.listen(port, () => {
 console.log("Server running at port= " + port);
}); 