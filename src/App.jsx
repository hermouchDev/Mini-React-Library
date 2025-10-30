import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Bibliotheque from "./Components/Bibliotheque";
import Details from "./Components/Details";

import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
function App() {
        const livresData = [
        {
            ISBN: "123456789",
            Titre: "Dune",
            Auteur: "Frank Herbert",
            Prix: 250,
            Genre: "Science Fiction",
        },
        {
            ISBN: "987654321",
            Titre: "Orgueil et Préjugés",
            Auteur: "Jane Austen",
            Prix: 180,
            Genre: "Romance",
        },
        {
            ISBN: "543216789",
            Titre: "Le Seigneur des Anneaux",
            Auteur: "J.R.R. Tolkien",
            Prix: 300,
            Genre: "Fantasy",
        },
        {
            ISBN: "741455943",
            Titre: "Sherlock Holmes",
            Auteur: "Arthur Conan Doyle",
            Prix: 220,
            Genre: "Mystère",
        },
    ];
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Bibliotheque livresData={livresData} />} />
                    <Route path="/details" element={<Details livresData={livresData} />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
