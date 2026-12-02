import { updateBook, createBook } from "../../services/bookService";
import InputField from "../inputfield/InputField";
import Button from "../button/Button";
import { useState } from "react";
import { validateBook } from "../../helper/validateForm";
import { toast } from "react-toastify";

const AddBook = ({formData, setFormData, editId, setEditId, categories, refreshBooks}) => {
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateBook(formData, editId);
        setErrors(validationErrors);

        if(Object.keys(validationErrors).length !== 0)
            return;

        const form = new FormData();
        form.append("title", formData.title);
        form.append("author", formData.author);
        form.append("description", formData.description);
        form.append("price", formData.price);
        form.append("categoryId", Number(formData.categoryId));
        form.append("stock", formData.stock);
        if (formData.image) {
            form.append("image", formData.image);
        }

        if (editId) {
            await updateBook(editId, form);
        } else {
            await createBook(form);
        }
        toast.success(editId ? "Book Updated!" : "Book Added!")

        setFormData({ title: "", author: "", description: "", price: "", categoryId: "", stock: "", image: null });
        setEditId(null);
        setErrors({});
        refreshBooks();
    };

    return (
        <div className="row text-center mb-5">
            <div className="card shadow mt-3 p-3">

                <form onSubmit={handleSubmit} className="mb-4">
                    <div className="row">
                        <div className="col-md-3 p-2">
                            <InputField type="text" name="title" placeholder="Title" className="form-control" value={formData.title} onChange={handleChange} />
                            {errors.title && <small className="text-danger mt-1 fw-bold">{errors.title}</small>}
                        </div>
                        <div className="col-md-3 p-2">
                            <InputField type="text" name="author" placeholder="Author" className="form-control" value={formData.author} onChange={handleChange} />
                            {errors.author && <small className="text-danger mt-1 fw-bold">{errors.author}</small>}                            
                        </div>
                        <div className="col-md-3 p-2">
                            <InputField type="text" name="description" placeholder="Description" className="form-control" value={formData.description} onChange={handleChange} />
                            {errors.description && <small className="text-danger mt-1 fw-bold">{errors.description}</small>}                        
                        </div>
                        <div className="col-md-3 p-2">
                            <InputField type="number" name="price" placeholder="Price" className="form-control" value={formData.price} onChange={handleChange} />
                            {errors.price && <small className="text-danger mt-1 fw-bold">{errors.price}</small>}                        
                        </div>
                        <div className="col-md-3 p-2">
                            <select name="categoryId" className="form-control mt-4 fw-bold" value={formData.categoryId} onChange={handleChange}>
                                <option value="">Select Category</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            {errors.categoryId && <small className="text-danger mt-1 fw-bold">{errors.categoryId}</small>}
                        </div>
                        <div className="col-md-3 p-2">
                            <InputField type="text" name="stock" placeholder="Stock" className="form-control" value={formData.stock} onChange={handleChange} />
                            {errors.stock && <small className="text-danger mt-1 fw-bold">{errors.stock}</small>}                        
                        </div>
                        <div className="col-md-3 p-2 w-50">
                            <InputField type="file" name="image" className="form-control" onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })} />
                            {errors.image && <small className="text-danger mt-1 fw-bold">{errors.image}</small>}
                        </div>
                    </div>

                    <Button className="btn btn-primary mt-3" text={editId ? "Update Book" : "Add Book"} />
                </form>
            </div>
        </div>
    )
};

export default AddBook;