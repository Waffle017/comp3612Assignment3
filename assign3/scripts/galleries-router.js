function handleAllGalleries(galleries, app){
    app.get('/api/galleries', (req,resp) => {resp.json(galleries)})
}

function handleGalleriesCountry(galleries,app){
    app.get('/api/galleries/:country', (req,resp) =>{
        const country = req.params.country.toLowerCase();
        if(country){
            const matches = galleries.filter(p => p.GalleryCountry.toLowerCase() == country)
            if (matches){
                resp.json(matches);
            } else {
                resp.json([{error: "No gallery in provided country"}])
            }
        }
    });  
}

module.exports = {
    handleAllGalleries,
    handleGalleriesCountry
}