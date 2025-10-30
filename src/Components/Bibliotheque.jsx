import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Bibliotheque = ({livresData}) => {
    const [livres, setLivres] = useState([]);
    const [livresFiltres, setLivresFiltres] = useState([]);
    const [genreSelectionne, setGenreSelectionne] = useState("Tous");
    const [panier, setPanier] = useState([]);

    const genres = [
        "Tous",
        "Science Fiction",
        "Romance",
        "Fantasy",
        "Mystère",
    ];

    useEffect(() => {
        setLivres(livresData);
        setLivresFiltres(livresData);
    }, [livresData]);


    const filtrerLivres = (genre) => {
        setGenreSelectionne(genre);
        if (genre === "Tous") {
            setLivresFiltres(livres);
        } else {
            setLivresFiltres(livres.filter((livre) => livre.Genre === genre));
        }
    };

    const ajouterAuPanier = (livre) => {
        setPanier([...panier, livre]);
    };

    const supprimerDuPanier = (index) => {
        const nouveauPanier = panier.filter((_, i) => i !== index);
        setPanier(nouveauPanier);
    };

    const calculerTotal = () => {
        return panier.reduce((total, livre) => total + livre.Prix, 0);
    };

    return (
        <div className="container mt-4">
            <header className="header mb-4">
                <h2>Ma Bibliothéque 📚</h2>
                <div className="buttons">
                    <Link to="/">
                        <button>Accueil</button>
                    </Link>
                    <Link to="/details">
                        <button>Détails</button>
                    </Link>
                </div>
            </header>
            <div className="row">
                <div className="col-md-8">
                    <div className="mb-3">
                        <label htmlFor="genreSelect" className="form-label">
                            Choisissez un genre :
                        </label>
                        <select
                            id="genreSelect"
                            className="form-select"
                            value={genreSelectionne}
                            onChange={(e) => filtrerLivres(e.target.value)}
                        >
                            {genres.map((genre) => (
                                <option key={genre} value={genre}>
                                    {genre}
                                </option>
                            ))}
                        </select>
                    </div>

                    <h4>Livres du genre : {genreSelectionne}</h4>

                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>ISBN</th>
                                <th>Titre</th>
                                <th>Auteur</th>
                                <th>Prix</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {livresFiltres.map((livre) => (
                                <tr key={livre.ISBN}>
                                    <td>{livre.ISBN}</td>
                                    <td>{livre.Titre}</td>
                                    <td>{livre.Auteur}</td>
                                    <td>{livre.Prix} DH</td>
                                    <td>
                                        <button
                                            className="btn btn-success btn-sm"
                                            onClick={() =>
                                                ajouterAuPanier(livre)
                                            }
                                        >
                                            Ajouter au panier
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <Link to="/details" className="btn btn-primary mb-2">
                        Voir tous les livres
                    </Link>
                </div>

                <div className="col-md-4">
                    <div className="card">
                        <div className="card-header">
                            <h3>Panier</h3>
                        </div>
                        <div className="card-body">
                            {panier.length === 0 ? (
                                <p>Le panier est vide</p>
                            ) : (
                                <>
                                    <ul className="list-group">
                                        {panier.map((livre, index) => (
                                            <li
                                                key={index}
                                                className="list-group-item d-flex justify-content-between align-items-center"
                                            >
                                                {livre.Titre} : {livre.Prix} DH
                                                <button
                                                    className="btn btn-warning btn-sm"
                                                    onClick={() =>
                                                        supprimerDuPanier(index)
                                                    }
                                                >
                                                    Supprimer
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-3">
                                        <strong>
                                            Total : {calculerTotal()} DH
                                        </strong>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Bibliotheque;
