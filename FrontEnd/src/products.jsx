import React, {useEffect, useState} from "react";       //A hook is a special function React provides that lets you “hook into” React’s features inside functional components.
import {Link, useNavigate} from "react-router-dom";
import "./products.css";

/*
useEffect is a hook for side effects — things that happen outside the normal rendering flow. useEffect is for  side effects that should run automatically after render
Side effects include:
Fetching data from an API
Subscribing/unsubscribing to events
Updating the document title
Setting timers
Think of it as: “Run this extra piece of code after React has updated the DOM.”
*/

function Products(){
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [aiAdvice, setAdvice] = useState("");
    const itemsPerPage = 10;

/*
The first argument is a function (your effect).(useEffect)
The second argument is a dependency array:
[] → run only once after the component mounts
 */
    useEffect(() =>{
        const loadProducts = async()=>{
            try{
                const token = localStorage.getItem("token");
                const res = await fetch("http://localhost:3000/products",{
                    headers:{
                        Authorization: "Bearer "+token,
                    },
                });

                if(!res.ok){
                    throw new Error("Unauthorized or server error");
                }
                const data = await res.json();
                console.log("products from api:", data);
                setProducts(data);
            }
            catch(err){
                console.error(err);
                setError("Could not load products");
            }
            finally{
                setLoading(false);
            }
        };
        loadProducts();         //Because it’s a variable holding a function, can immediately call it with loadProducts() inside the effect.
    }, []);

    if (loading) return <p>Loading...</p>;
    if(error) return <p>{error}</p>;

    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) && p.quantity >= p.min_order);
    const pageProducts = filteredProducts.slice(
        page*itemsPerPage, (page+1)*itemsPerPage
    );
    const toggleSelect = (product) => {
        setSelected(prev => {        //React automatically passes the current state value into the function as prev
            const exists = prev.find(p => p.products_id === product.products_id);
            if(exists){
                return prev.filter(p => p.products_id !== product.products_id);
            }
            return [...prev, {...product, orderQty: product.min_order}];     //product has every attribute of a vegetabel. orderQty: explicitly specifies
        });
    };

    const changeQty = (id, qty) => {
        setSelected(prev => 
            prev.map(item => {
                if (item.products_id === id){
                    if(qty < item.min_order) return item;
                    else return {...item, orderQty: qty};
                }
                return item;
            })
        );
    };

    const totalCost = selected.reduce((sum, item) => sum + item.current_price*item.orderQty, 0);  //sets the starting value of sum to 0; .reduce iterates through the array; .reduce(callback, initialValue)
/*
The callback function always receives these arguments:
accumulator (sum in your example) → the running total/result so far.
currentValue (item in your example) → the current element of the array.
currentIndex → the index of the current element (optional).
array → the whole array being reduced (optional).
*/

    const handleOrder = async () => {
        const token = localStorage.getItem("token");
        const orderItems = selected.map(item => ({
            product_id: item.products_id,
            quantity: item.orderQty,               //reduces size; selected contains a lot
            price: item.current_price
        }));

        const res= await fetch("http://localhost:3000/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token
            },
            body: JSON.stringify({items: orderItems})
        });

        const data =await res.json();
        if(res.ok){
            alert("Order placed!");
            setSelected([]);
        }else{
            alert(data.message);
        }
    };

/*
    const checkFeas = async () => {
        if(selected.length === 0) return;
        const last = selected[selected.length - 1];
        const res = await fetch("http://localhost:3000/ai-check", {
            method: "POST", headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                name: last.name,
                price: last.current_price,
                quantity: last.orderQty,
                availabel: last.quantity,
                minOrder: last.min_order
            })
        });
        const data = await res.json();
        setAdvice(data.result);
    };
*/

    return(
        <div className = "products-page">

            <div className="left-panel">
                <input className = "search-box" type = "text" placeholder = "Search products..."
                    value = {search} onChange = {e => setSearch(e.target.value)}/>

                <div className = "products-list">
                    <Link to = "/addProducts">
                        <button className = "add-product2">
                            Add New Product
                        </button>
                    </Link>
                    {pageProducts.map((p) => (
                        <div key = {p.products_id} className = "product-card">   {/*key is a React-only property that helps React efficiently update lists*/}
                            <div className = "product-top">
                                <div className = "product-name">{p.name}</div>
                                <input type = "checkbox" checked = {selected.some(s => s.products_id === p.products_id)}     
                                    onChange = {() => toggleSelect(p)}/>     {/*When the change event happens, call this function; if wrote toggleSelect(p)only, it would be executed immediately during render*/}
                            </div>

                            <div className = "product-details">
                                <p><strong>Description: </strong> {p.description || "No description"}</p>
                                <p><strong>Price: </strong> {p.current_price}</p>
                                <p><strong>Quantity avilable: </strong> {p.quantity} {p.unit}</p>
                                <p><strong>Minimum order: </strong>{p.min_order}</p>
                                <p><strong>Added: </strong> {p.created_at ? new Date(p.created_at.replace(" ", "T")).toLocaleString() : "Unknown"}
                                </p>
                            </div>
                        </div>
                    ))}

                    <div className = "pagination">
                        <button disabled = {page===0} onClick = {() => setPage(prev => prev - 1)}>
                            Previous
                        </button>
                        <span>Page {page + 1}</span>                                                                     //for 10 products per page
                        <button disabled = {(page + 1) * itemsPerPage >= filteredProducts.length}
                            onClick = {() => setPage(prev => prev + 1)}>Next</button>
                        <button onClick = {() => setPage(0)}>1</button>
                        <button onClick = {() => setPage(Math.ceil((filteredProducts.length)/itemsPerPage) - 1) }>Last</button>
                    </div>
                </div>
            </div>
            
{/*
            <div className = "ai-panel">
                <h3>AI Feasibility Check</h3>
                <button onClick = {checkFeas}>
                    Analyze Latest Product                                //gives ai advice
                    </button>
                <div className = "ai-result">
                    {aiAdvice || "No analysis yet"}
                </div>
            </div>
*/}

            <div className= "right-panel">
                <button className = "order-btn" onClick = {handleOrder}>
                    Order now
                </button>
                <h3>Selected items</h3>
                {selected.length === 0 && (
                    <p className = "empty">No items selected</p>
                )}
                <ul className = "selected-list">        {/*an HTML element that groups a list of items together*/} {/*<ul> is the container for an unordered list, and <li> defines each item in that list. */}
                    {selected.map(item => (
                        <li key = {item.products_id} className = "selected-item">
                            <div>
                                <strong>{item.name}</strong>
                            </div>

                            <div>
                                Qty:
                                <input type = "number" step = {item.min_order} max = {item.quantity} value = {item.orderQty}
                                onChange = {e => changeQty(item.products_id, Number(e.target.value))}
                                style = {{width: "60px", marginLeft: "6px"}}/>
                            </div>   {/*Qty is a label*/}

                            <div>
                                Price: {item.current_price}
                            </div>

                            <div>
                                Item total: {(item.current_price * item.orderQty).toFixed(2)}
                            </div>
                        </li>
                    ))}
                </ul>
                {selected.length>0 && (
                    <h4 className = "total">
                        Total: {totalCost.toFixed(2)}
                    </h4>
                )}
            </div>
        </div>
    );
}

export default Products;