function handleAllPaintings(paintings, app) {
    app.get('/api/paintings', (req,resp) => {resp.json(paintings)})
}

function handleSinglePaintingID(paintings,app){
    app.get('/api/painting/:id', (req,resp) => {
        const painting = req.params.id;
        if(painting){
            const matches = paintings.filter(p => p.paintingID == painting)
            if (matches){
                resp.json(matches);
            } else {
                resp.json([{error: "No painting found with provided ID"}])
            }
        }
    });        
}

function handlePaintingGalleryID(paintings, app){
    app.get('/api/painting/gallery/:id', (req, resp) =>{
        const gallery = req.params.id;
        if (gallery){
            const matches = paintings.filter(p => p.gallery.galleryID == gallery)
            if (matches){
                resp.json(matches);
            } else {
                resp.json([{error: "No painting in gallery with provided ID"}])
            }
        }
    });
}

function handlePaintingArtistID(paintings, app){
    app.get('/api/painting/artist/:id', (req,resp) =>{
        const artist = req.params.id;
        if (artist){
            const matches = paintings.filter(p => p.artist.artistID == artist)
            if (matches){
                resp.json(matches);
            } else {
                resp.json([{error: "No artist paintings with provided ID"}])
            }
        }        

    })
}

function handlePaintingMinMax(paintings, app){
    app.get('/api/painting/year/:min/:max', (req,resp) => {
        const min = req.params.min;
        const max = req.params.max;
        const matches = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);

        if (matches){
            resp.json(matches)
        } else {
            resp.json([{error: "No match with provided year ranges"}])
        }


    })
}
function handlePaintingText(paintings, app){
    app.get('/api/painting/title/:text', (req,resp) =>{
        const text = req.params.text;

        if(text){
            const matches = paintings.filter(p => p.title.toLowerCase().includes(text));
            if (matches){
                resp.json(matches);
            
            } else {
                resp.json([{error: "Could not find a match with titles including provided title"}])
            }
        }
    })

}

function handlePaintingColour(paintings, app){
    app.get('/api/painting/color/:name', (req,resp) =>{
        const colorName = req.params.name;
        if(colorName){
           const matches = paintings.filter(p => 
            p.details.annotation.dominantColors.find(c => c.name.toLowerCase() === colorName))
         if(matches){
            resp.json(matches);
        } else {
            resp.json([{error: "No colors matching the provided color name"}])
        }
    }
    })

}
module.exports = {
    handleAllPaintings,
    handleSinglePaintingID,
    handlePaintingGalleryID,
    handlePaintingArtistID,
    handlePaintingMinMax,
    handlePaintingText,
    handlePaintingColour
}