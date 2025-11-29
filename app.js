import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";


export default function CategoriesPage() {
const [categories, setCategories] = useState([]);
const [name, setName] = useState("");
const [description, setDescription] = useState("");
const navigate = useNavigate();


const loadData = async () => {
try {
const res = await fetch("https://northwind.vercel.app/api/categories");
const data = await res.json();
setCategories(data);
} catch (err) {
console.error("Fetch error:", err);
}
};


useEffect(() => {
loadData();
}, []);


const handleSubmit = async (e) => {
e.preventDefault();
try {
const newCategory = { name, description };
const res = await fetch("https://northwind.vercel.app/api/categories", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(newCategory),
});
const created = await res.json();
setCategories((prev) => [...prev, created]);
setName("");
setDescription("");
} catch (err) {
console.error("Create error:", err);
}
};



const handleDelete = async (id) => {
try {
await fetch(`https://northwind.vercel.app/api/categories/${id}`, {
method: "DELETE",
});
setCategories((prev) => prev.filter((c) => c.id !== id));
} catch (err) {
console.error("Delete error:", err);
}
};


return (
<div className="p-8 max-w-6xl mx-auto">
<h1 className="text-3xl font-bold mb-6">Categories</h1>


{}
<form
onSubmit={handleSubmit}
className="grid grid-cols-1 gap-4 mb-10 bg-gray-100 p-5 rounded-xl shadow"
>
<input
className="p-3 rounded-xl border"
placeholder="Name"
value={name}
onChange={(e) => setName(e.target.value)}
required
/>
<textarea
className="p-3 rounded-xl border"
placeholder="Description"
value={description}
onChange={(e) => setDescription(e.target.value)}
/>
<Button type="submit" className="w-fit">Add Category</Button>
</form>


{}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
{categories.map((cat) => (
<Card key={cat.id} className="shadow-md rounded-2xl">
<CardContent className="p-5">
<h2 className="text-xl font-semibold mb-2">{cat.name}</h2>
<p className="text-gray-600 mb-4">{cat.description}</p>


<div className="flex gap-3">
<Button onClick={() => navigate(`/detail/${cat.id}`)}>
Detail
</Button>
<Button variant="destructive" onClick={() => handleDelete(cat.id)}>
Delete
</Button>
</div>
</CardContent>
</Card>
))}
</div>
</div>
);
}