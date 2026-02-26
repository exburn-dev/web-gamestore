import { useState } from "react";
import {type Route} from "../../.react-router/types/src/Pages/+types/AddGame";

type Genre = {
    id: number,
    name: string,
}

const defaultFormData = {
    name: '',
    genre: '',
    price: 0,
    releaseDate: ''
}

export const clientLoader = (async ({
    params,
}: Route.ClientLoaderArgs) => {
    const res = await fetch('/api/genres');
    return (await res.json()) as Genre[];
});

function AddGame({
    loaderData,
}: Route.ComponentProps) {
    const [formData, setFormData] = useState({
        ...defaultFormData
    });

    if(!loaderData) {
        return <div>Loading...</div>
    }

    const handleChange = (e: any) => {
        const {name, value} = e.target;
        
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        
        try {
            const response = await fetch("/api/games/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    genre: formData.genre,
                    price: formData.price,
                    releaseDate: formData.releaseDate,
                })
            })

            if(!response.ok) {
                throw new Error("Failed to create game");
            } 

            setFormData(defaultFormData);
        }
        catch (err) {
            
        }
    };

    return <div className="px-8 py-2">
        <h1 className="mb-6 text-3xl">Create Game:</h1>
        <div className="flex flex-col gap-4 [&_input]:bg-slate-100 [&_input]:rounded-md [&_input]:text-slate-900">
            <div>
                <p>Name: </p>
                <input 
                    className=""
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required />
            </div>

            <div>
                <p>Genre: </p>
                <select name="genre" onChange={handleChange}>
                    {loaderData.map(genre => (
                        <option>
                            {genre.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <p>Price: </p>
                <input 
                    className=""
                    name="price"
                    type="number"
                    step={0.01}
                    value={formData.price}
                    onChange={handleChange}
                    required />
            </div>

            <div>
                <p>Release Date: </p>
                <input 
                    className=""
                    name="releaseDate"
                    type="date"
                    value={formData.releaseDate}
                    onChange={handleChange}
                    required />
            </div>
        </div>
    </div>
}

export default AddGame;