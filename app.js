
const sampleRecipes = [
    {
        name: "Spaghetti Carbonara",
        desc: "Classic Italian pasta with eggs, cheese, pancetta, and pepper.",
        favorite: false
    },
    {
        name: "Chicken Tikka Masala",
        desc: "Tender chicken pieces in a creamy tomato sauce with spices.",
        favorite: true
    },
    {
        name: "Vegetable Stir Fry",
        desc: "Mixed veggies sautéed in soy sauce and garlic.",
        favorite: false
    }
];

const recipeList = document.getElementById('recipe-list');
const recipeForm = document.getElementById('recipe-form');
const recipeName = document.getElementById('recipe-name');
const recipeDesc = document.getElementById('recipe-desc');

function renderRecipes(recipes) {
    recipeList.innerHTML = '';
    // Sort: favorites first
    const sorted = [...recipes].sort((a, b) => b.favorite - a.favorite);
    sorted.forEach((recipe, idx) => {
        const li = document.createElement('li');
        li.className = 'recipe-item';
        li.innerHTML = `
            <div style="display:flex; align-items:center; justify-content:space-between;">
                <div class="recipe-title">${recipe.name}</div>
                <button class="star-btn" data-idx="${idx}" aria-label="Favorite">
                    <span class="star-icon" style="font-size:1.3em; color:${recipe.favorite ? '#f6c700' : '#cbd5e1'}">${recipe.favorite ? '★' : '☆'}</span>
                </button>
            </div>
            <div class="recipe-desc">${recipe.desc}</div>
            <button class="delete-btn" data-idx="${idx}">Delete</button>
        `;
        recipeList.appendChild(li);
    });
}

let recipes = [...sampleRecipes];
renderRecipes(recipes);

recipeForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = recipeName.value.trim();
    const desc = recipeDesc.value.trim();
    if (name && desc) {
        recipes.push({ name, desc, favorite: false });
        renderRecipes(recipes);
        recipeName.value = '';
        recipeDesc.value = '';
    }
});

recipeList.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-btn')) {
        const idx = parseInt(e.target.getAttribute('data-idx'));
        // Find the recipe in sorted order
        const sorted = [...recipes].sort((a, b) => b.favorite - a.favorite);
        const recipeToDelete = sorted[idx];
        // Find original index
        const origIdx = recipes.indexOf(recipeToDelete);
        recipes.splice(origIdx, 1);
        renderRecipes(recipes);
    }
    if (e.target.classList.contains('star-btn') || e.target.classList.contains('star-icon')) {
        let btn = e.target;
        if (btn.classList.contains('star-icon')) btn = btn.parentElement;
        const idx = parseInt(btn.getAttribute('data-idx'));
        const sorted = [...recipes].sort((a, b) => b.favorite - a.favorite);
        const recipeToToggle = sorted[idx];
        const origIdx = recipes.indexOf(recipeToToggle);
        recipes[origIdx].favorite = !recipes[origIdx].favorite;
        renderRecipes(recipes);
    }
});
