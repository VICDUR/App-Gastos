import { apiFetch } from "../utils/api.js";
import { getToken } from "../utils/auth.js";

const form = document.getElementById("expenseForm");
const inputTitle = document.getElementById("expenseTitle");
const inputAmount = document.getElementById("expenseAmount");
const selectCategory = document.getElementById("expenseCategory");
const inputDate = document.getElementById("expenseDate");
const btnSave = document.getElementById("saveExpense");
const btnUpdate = document.getElementById("updateExpense");
const btnCancel = document.getElementById("cancelUpdate");
const inputId = document.getElementById("expenseId");
const expenseList = document.getElementById("expenseList");

async function loadCategories() {
  try {
    const token = getToken();
    const categories = await apiFetch("/categories/list", "GET", null, token);
    selectCategory.innerHTML = `<option value="">Selecciona una categoria</option>`;
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category._id;
      option.textContent = category.name;
      selectCategory.appendChild(option);
    });
  } catch (error) {
    console.error(error);
    alert("No pudimos cargar las categorias");
  }
};

async function saveExpense() {
    const title = inputTitle.value.trim();
    const amount = inputAmount.value.trim();
    const category = selectCategory.value.trim();
    const date = inputDate.value;
    
    if(!title || !amount || !category){
        return alert("Todos los campos son obligatorios");
    }
    try {

        const token = getToken();

           // Obtener gastos existentes
        const expenses = await apiFetch("/expenses/list", "GET", null, token);

        //  Verificar si ya existe uno igual
        const duplicate = expenses.find(exp =>
            exp.title === title &&
            exp.amount == amount &&
            exp.category._id === category &&
            exp.date.slice(0,10) === date
        );

        if(duplicate){
            return alert("Este gasto ya existe, cambia la fecha, si quieres que el registro sea exitoso");
        }

        await apiFetch("/expenses/new", "POST", {title, amount, category, date}, token);
        alert("Gasto creado correctamente");
        form.reset();
        loadExpenses();
    } catch (error) {
        console.error(error);
        alert("No se pudo crear el gasto");
    }
}


async function loadExpenses() {
  try {
    const token = getToken();
    const expenses = await apiFetch("/expenses/list", "GET", null, token);
    expenseList.innerHTML = "";
    expenses.forEach((expense) => {
   
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${expense.title} - $${expense.amount} (${expense.category.name})</span>
        <div>
          <button id="editExpense" class="edit">Editar</button>
          <button id="deleteExpense" class="delete">Eliminar</button>
        </div>
      `;
      //Eliminar gastos
      li.querySelector("#deleteExpense").addEventListener("click", () =>
        deleteExpense(expense._id)
      );
      // Al hacer clic en "Editar" se carga la categoría en el formulario
      li.querySelector("#editExpense").addEventListener("click", () =>
        editExpense(expense)
      );
      expenseList.appendChild(li);
    });
  } catch (error) {
    console.error("Error al cargar gastos:", error.message);
    alert("No se pudieron cargar los gastos.");
  }
}

// Funciones auxiliares 
//Funcion Eliminar un gasto 
async function deleteExpense(id) {
    if (!confirm("¿desea eliminar el gasto?")) return;
    try {
        const token = getToken();
        await apiFetch(`/expenses/delete/${id}`, "DELETE", null, token);
        alert("Gasto eliminado correctamente");
        loadExpenses();
    } catch (error) {
        console.error("Error al eliminar gasto:", error);
        alert("No se pudo eliminar el gasto");
    }
}

function editExpense(expense){
    inputTitle.value = expense.title;
    inputAmount.value = expense.amount;
    selectCategory.value = expense.category._id;
    inputDate.value = expense.date ? expense.date.split('T')[0] : "";
    inputId.value = expense._id;
    btnSave.style.display = "none";
    btnUpdate.style.display = "inline-block";
    btnCancel.style.display = "inline-block";
}

//Funcion de Actualizar 
async function updateExpense() {
    const id = inputId.value;
    const title = inputTitle.value;
    const amount = inputAmount.value;
    const category = selectCategory.value;
    const date = inputDate.value;

    if (!title || !amount || !category) {
        alert("Complete todos los gastos");
        return;
    };
    
    try {
        const token = getToken();
        await apiFetch(`/expenses/update/${id}`, "PUT", {title, amount, category, date}, token);       
        alert("Gastos actualizado correctamente");
        cancelUpdate();
        loadExpenses();
    } catch (error) {
        console.error(error);
        alert("No se pudo actualizar el gasto");
    }
}

function cancelUpdate(){
    btnSave.style.display = "inline-block";
    btnUpdate.style.display = "none";
    btnCancel.style.display = "none";
    form.reset();
}

btnSave.addEventListener("click", saveExpense);
btnUpdate.addEventListener("click", updateExpense);
btnCancel.addEventListener("click", cancelUpdate);

document.addEventListener("DOMContentLoaded", () => {
    loadCategories();
    loadExpenses();
});