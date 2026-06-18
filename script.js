const places = [

{
    name: "Taj Mahal",
    image:
    "https://images.unsplash.com/photo-1564507592333-c60657eea523",

    description:
    "One of the Seven Wonders of the World.",

    rating: "⭐ 4.9",

    map:
    "https://maps.google.com/?q=Taj+Mahal"
},

{
    name: "Golden Temple",

    image:
    "https://images.unsplash.com/photo-1587474260584-136574528ed5",

    description:
    "The holiest shrine of Sikhism.",

    rating: "⭐ 4.8",

    map:
    "https://maps.google.com/?q=Golden+Temple"
},

{
    name: "Mysore Palace",

    image:
    "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33",

    description:
    "Royal residence of Mysore Kings.",

    rating: "⭐ 4.7",

    map:
    "https://maps.google.com/?q=Mysore+Palace"
},

{
    name: "Varanasi",

    image:
    "https://images.unsplash.com/photo-1561361513-2d000a50f0dc",

    description:
    "Spiritual capital of India.",

    rating: "⭐ 4.8",

    map:
    "https://maps.google.com/?q=Varanasi"
}

];

const container =
document.getElementById("placesContainer");

function displayPlaces(data)
{
    container.innerHTML = "";

    data.forEach(place =>
    {
        container.innerHTML += `

        <div class="col-md-6 col-lg-3">

            <div class="card h-100">

                <img src="${place.image}"
                     class="card-img-top">

                <div class="card-body">

                    <h5>${place.name}</h5>

                    <p>
                    ${place.description}
                    </p>

                    <p>
                    ${place.rating}
                    </p>

                    <a href="${place.map}"
                       target="_blank"
                       class="btn btn-primary">

                        View Map

                    </a>

                </div>

            </div>

        </div>
        `;
    });
}

displayPlaces(places);

function searchPlace()
{
    const value =
    document.getElementById("searchBox")
            .value
            .toLowerCase();

    const filtered =
    places.filter(place =>
        place.name
        .toLowerCase()
        .includes(value)
    );

    displayPlaces(filtered);
}

function toggleTheme()
{
    document.body
            .classList
            .toggle("dark-mode");
}
