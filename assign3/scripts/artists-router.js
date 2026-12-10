
function handleAllArtists(artists, app){
    app.get('/api/artists', (req,resp) => {resp.json(artists)});

}

function handleArtistsCountry(artists, app){
    app.get('/api/artists/:country', (req,resp) =>{
        const country = req.params.country.toLowerCase();
        if(country){
            const matches = artists.filter(p => p.Nationality.toLowerCase() == country)
            if (matches){
                resp.json(matches);
            } else {
                resp.json([{error: "No country found"}])
            }
        }
    });
}

module.exports ={
    handleAllArtists,
    handleArtistsCountry
}