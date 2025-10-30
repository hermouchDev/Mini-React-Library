import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Details = ({livresData}) => {
    const [livres, setLivres] = useState([]);

    useEffect(() => {
        setLivres(livresData);
    }, [livresData]);

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Détails des livres</h1>
                <Link to="/" className="btn btn-primary">
                    Retour à l'accueil
                </Link>
            </div>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ISBN</th>
                        <th>Titre</th>
                        <th>Auteur</th>
                        <th>Prix</th>
                        <th>Genre</th>
                    </tr>
                </thead>
                <tbody>
                    {livres.map((livre) => (
                        <tr key={livre.ISBN}>
                            <td>{livre.ISBN}</td>
                            <td>{livre.Titre}</td>
                            <td>{livre.Auteur}</td>
                            <td>{livre.Prix} DH</td>
                            <td>{livre.Genre}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Details;
