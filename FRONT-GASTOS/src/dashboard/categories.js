import { apiFetch } from "../utils/api.js";
import { getToken } from "../utils/auth.js";
//Referencias a elementos del DOM
const form = document.getElementById("categoryForm");
const inputName = document.getElementById("categoryName");
const inputId = document.getElementById("categoryId");
const btnSave = document.getElementById("saveCategory");
const btnUpdate = document.getElementById("updateCategory");
const btnCancel = document.getElementById("cancelUpdate");
const list = document.getElementById("categoryList");

async function saveCategory() {
  const name = inputName.value.trim();
  if (!name) {
    alert("Escribe un nombre para la categoria");
    return;
  }
  try {
    const token = getToken();
    await apiFetch("/categories/new", "POST", { name }, token);
    alert("Categoria guardad correctamente");
    form.reset();
    loadCategories();
  } catch (error) {
    alert("No se pudo guardar la categoria");
    console.error(error);
  }
}


async function loadCategories() {
  try {
    const token = getToken();
    const categories = await apiFetch("/categories/list", "GET", null, token);
    list.innerHTML = "";
    categories.forEach((category) => {
      const li = document.createElement("li");
      li.innerHTML = `
                <span>${category.name}</span>
                <button class="btnEdit">Editar</button>
                <button class="btnDelete">Eliminar</button>
            `;
      li.querySelector(".btnEdit").addEventListener("click", () => {
        console.log("Category")
        editCategory(category);
        }
      );
      console.log(li.querySelector(".btnDelete"))
      li.querySelector(".btnDelete").addEventListener("click", () =>{
        console.log('Elimiar');}
      );
      list.appendChild(li);
    });
  } catch (error) {
    console.error(error);
    alert("No se pudieron cargar las categorias");
  }
}

document.addEventListener("DOMContentLoaded", loadCategories);


function editCategory (category){
    inputId.value = category._id;
    inputName.value  = category.name;
    btnSave.style.display = "none";
    btnUpdate.style.display = "inline-block";
    btnCancel.style.display = "inline-block";
}

function cancelUpdate(){
    btnSave.style.display = "inline";
    btnUpdate.style.display = "none";
    btnCancel.style.display = "none";
    form.reset();
}

async function updateCategory(){
    const id = inputId.value;
    const name = inputName.value;

    if(!id || !name){
        alert("completa todos los campos");
        return
    };
    try {
        const token = getToken();
        await apiFetch(`/categories/${id}`, 'PUT', {name}, token);
        alert('Categoria actualizada correctamente');
        cancelUpdate();
        loadCategories();

    } catch (error) {
        console.error(error)
    }
}


//Asignar eventos a botones
btnSave.addEventListener("click", saveCategory);
btnCancel.addEventListener('click', cancelUpdate);
btnUpdate.addEventListener("click", updateCategory);