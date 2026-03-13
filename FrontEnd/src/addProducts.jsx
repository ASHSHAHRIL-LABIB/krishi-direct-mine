import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import "./addProducts.css";

function AddProducts (){
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [morder, setMorder] = useState("");
    const [unit, setUnit] = useState("");
    const [quantity, setQuantity] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const productData = {
            name, description, current_price: price, unit, quantity, min_order: morder
        };

        const token = localStorage.getItem("token");

        try{
            const res = await fetch("http://localhost:3000/addProducts",
                {method: "POST", headers: {"Content-Type": "application/json",
                    Authorization: "Bearer " + token
                },
                body: JSON.stringify(productData)});
            
            const data = await res.json();
            if(res.ok){
                alert("Product added successfully");
                navigate("/products");
            }
            else{
                setError(data.message||"Failed to add product");
            }

        }
        catch(err){
            console.error(err);
            setError("Server error. Try again later.")
        }
        finally{
            setLoading(false);
        }
    }

    return(
        <div className = "add-product">
            <div className = "picture"></div>
            <div className = "header">
                <h1>Add Product</h1>
            </div>
            <div className = "picpad">
                <form className = "product-form" onSubmit = {handleSubmit}>
                    <input type = "text" placeholder = "Name" value = {name} required onChange = {(e) => setName(e.target.value)}/>
                    <input type = "text" placeholder = "Description" value = {description} onChange = {(e) => setDescription(e.target.value)}/>
                    <input type = "Number" step = "0.01" placeholder = "Price" value = {price} onChange = {(e) => setPrice(e.target.value)}/>
                    <input type = "text" placeholder = "Unit" value = {unit} onChange = {e => setUnit(e.target.value)}/>
                    <input type = "number" step = "0.01" placeholder = "Quantity" value = {quantity} onChange = {e => setQuantity(e.target.value)}/>
                    <input type = "number" step = "0.001" placeholder = "Minimum order quantity" value = {morder} onChange = {e => setMorder(e.target.value)}/>
                    {error && <p className = "error">{error}</p>}
                    <button type = "submit" disabled = {loading}>
                        {loading? "Adding...": "Add"}
                    </button>
                </form>
            </div>

        </div>
    )

}

export default AddProducts;