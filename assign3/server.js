const express = require('express');
const app = express();

const dataProvider = require('./scripts/data-provider');
const {artists, galleries, paintingsNested} = dataProvider


const artistRouter = require('./scripts/artists-router.js')
artistRouter.handleAllArtists(artists, app);
artistRouter.handleArtistsCountry(artists, app);


const galleriesRouter = require('./scripts/galleries-router.js')
galleriesRouter.handleAllGalleries(galleries, app);
galleriesRouter.handleGalleriesCountry(galleries, app);

const paintingsRouter = require('./scripts/paintings-router.js')
paintingsRouter.handleAllPaintings(paintingsNested, app);
paintingsRouter.handleSinglePaintingID(paintingsNested, app);
paintingsRouter.handlePaintingGalleryID(paintingsNested, app);
paintingsRouter.handlePaintingArtistID(paintingsNested, app);
paintingsRouter.handlePaintingMinMax(paintingsNested, app);
paintingsRouter.handlePaintingText(paintingsNested, app);
paintingsRouter.handlePaintingColour(paintingsNested, app);

const port = process.env.PORT || 8080;
app.listen(port, () => {
 console.log("Server running at port= " + port);
}); 