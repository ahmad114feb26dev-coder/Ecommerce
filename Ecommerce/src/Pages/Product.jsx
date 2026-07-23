import { useState } from "react";
import axios from "axios";
import "./ProductForm.css";

function Product({ refreshData, editingProduct }) {

    const [addProduct, setAddproduct] = useState({
        title: editingProduct ? editingProduct.title : "",
        description: editingProduct ? editingProduct.description : "",
        category: editingProduct ? editingProduct.category : "", // Dropdown ki value bhi yahan save hogi
        price: editingProduct ? editingProduct.price : "",
        qty: editingProduct ? editingProduct.qty : "",
        companyName: editingProduct ? editingProduct.companyName : "",
    });

    const [imageFile, setImageFile] = useState(null);

    function handler(e) {
        const { name, value } = e.target;
        setAddproduct({
            ...addProduct,
            [name]: value
        });
    }

    function handleImage(e) {
        setImageFile(e.target.files[0]); 
    }

    function Submit(e) {
        e.preventDefault();
        
        if (!editingProduct && !imageFile) {
            alert("Please select an image first!");
            return;
        }

        if (!addProduct.title || !addProduct.description || !addProduct.category || !addProduct.price || !addProduct.qty || !addProduct.companyName) {
            alert("Please fill all the fields!");
            return;
        }

        if (Number(addProduct.price) <= 0) {
            alert("Price must be greater than 0");
            return;
        }

        if (Number(addProduct.qty) <= 0) {
            alert("Quantity must be greater than 0");
            return;
        }

        const formData = new FormData();
        if (imageFile) {
            formData.append("image", imageFile); 
        }
        formData.append("title", addProduct.title);
        formData.append("description", addProduct.description);
        formData.append("category", addProduct.category);
        formData.append("price", addProduct.price);
        formData.append("qty", addProduct.qty);
        formData.append("companyName", addProduct.companyName); 

        const token = localStorage.getItem("token");
        const headers = {
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${token}` 
        };

        let apiCall;
        if (editingProduct) {
            apiCall = axios.put(`http://localhost:8500/User/cart/${editingProduct._id}`, formData, { headers });
        } else {
            apiCall = axios.post("http://localhost:8500/User/cart", formData, { headers });
        }

        apiCall.then((response) => {
            console.log("Success:", response.data);
            alert(response.data.message);
            
            // Success ke baad fields ko khali (reset) karne ka code
            setAddproduct({
                title: "",
                description: "",
                category: "",
                price: "",
                qty: "",
                companyName: "",
            });
            setImageFile(null); 
            // ----------------------------------------------------

            if (refreshData) {
                refreshData();
            }
        }).catch((err) => {
            console.log("error======");
            alert(err.response?.data?.message || err.message);
            console.log(err);
        });
    }

    return (
        <div>
            <div className="Container">
                <div className="main">
                    <h2>{editingProduct ? "Update Product Form" : "Add Product Form"}</h2>
                    <form>
                        <div>
                            <label>image:{!editingProduct && <span style={{color: "red"}}>*</span>}</label><br />
                            
                            {/* Custom Image Upload Field */}
                            <div style={{ 
                                display: "flex", 
                                alignItems: "center", 
                                border: "1px solid #ccc", 
                                padding: "5px", 
                                borderRadius: "5px", 
                                backgroundColor: "#fff", 
                                marginBottom: "5px",
                                width: "100%",
                                boxSizing: "border-box"
                            }}>
                                {/* Asal file input ko hide kar diya */}
                                <input 
                                    id="fileInput" 
                                    type="file" 
                                    name="image" 
                                    onChange={handleImage} 
                                    style={{ display: "none" }} 
                                />
                                
                                {/* Custom button jo hidden input ko click karega */}
                                <button 
                                    type="button" 
                                    onClick={() => document.getElementById("fileInput").click()} 
                                    style={{ 
                                        border: "1px solid #000", 
                                        padding: "4px 10px", 
                                        cursor: "pointer", 
                                        backgroundColor: "#efefef", 
                                        color: "#000", 
                                        marginRight: "10px", 
                                        borderRadius: "3px" 
                                    }}
                                >
                                    Choose file
                                </button>

                                {/* Input field jisme file ka naam show hoga */}
                                <input
                                    type="text"
                                    readOnly
                                    value={imageFile ? imageFile.name : (editingProduct ? "Current image will be kept" : "")}
                                    placeholder="No file chosen"
                                    style={{ 
                                        border: "none", 
                                        outline: "none", 
                                        width: "100%", 
                                        backgroundColor: "transparent",
                                        color: "#333"
                                    }}
                                />
                            </div>
                            {editingProduct && <small style={{ color: "gray" }}>Leave empty to keep current image</small>}<br />
                        </div>
                        
                        <div>
                            <label>Title:<span>*</span></label><br />
                            <input className="Fields" type="text" placeholder="Enter Your Title" name="title" onChange={handler} value={addProduct.title} /><br /><br />
                        </div>

                        <div>
                            <label>Description:<span>*</span></label><br />
                            <input className="Fields" type="text" placeholder="Enter your Description" name="description" onChange={handler} value={addProduct.description} /> <br /> <br />
                        </div>

                        <div>
                            <label>Company Name:<span>*</span></label><br />
                            <input className="Fields" type="text" placeholder="Enter Company Name" name="companyName" onChange={handler} value={addProduct.companyName} /> <br /> <br />
                        </div>

                        {/* ===== YAHAN CATEGORY DROPDOWN ADD KIYA HAI ===== */}
                        <div>
                            <label>Category:<span>*</span></label><br />
                            <select 
                                className="Fields" 
                                name="category" 
                                onChange={handler} 
                                value={addProduct.category}
                                style={{ cursor: "pointer", backgroundColor: "#fff" }}
                            >
                                <option value="" disabled>Select a category</option>
                                <option value="electronics">Electronics</option>
                                <option value="fashion">Fashion</option>
                                <option value="furniture">Furniture</option>
                                <option value="shoes">Shoes</option>
                                <option value="beauty">Beauty</option>
                                <option value="groceries">Groceries</option>
                            </select> 
                            <br /> <br />
                        </div>
                        {/* ================================================= */}

                        <div>
                            <label>price:<span>*</span></label><br />
                            <input className="Fields" type="number" min="1" placeholder="Enter your price" name="price" onChange={handler} value={addProduct.price} /> <br /> <br />
                        </div>

                        <div>
                            <label>Quantity:</label><br />
                            <input className="Fields" type="number" min="1" placeholder="Enter product Qunantity" name="qty" onChange={handler} value={addProduct.qty} /> <br /> <br />
                        </div>

                        <br /><br />
                    </form>
                    
                    <div className="ButtSetter"> 
                        <button onClick={Submit}>
                            {editingProduct ? "Update Product" : "Add Product"}
                        </button> 
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Product;