var mealList = [

/* =========================
   1️⃣ Pepperoni Pizza
========================= */
{
  ingreddients: [
    "Pizza dough",
    "Tomato sauce",
    "Mozzarella cheese",
    "Pepperoni slices",
    "Olive oil",
    "Italian seasoning",
    "Salt"
  ],
  instructions: [
    "Preheat oven to 220°C",
    "Roll out the dough on baking tray",
    "Spread tomato sauce evenly",
    "Add mozzarella and pepperoni",
    "Bake for 12-15 minutes until golden",
    "Slice and serve hot"
  ],
  nutrition: [
    { nutrName: "Calories",        quant: 450, unit: "kcal", icon: `<div class="nutri-icon icon-orange"><i class="fa-solid fa-fire"></i></div>` },
    { nutrName: "Protein",        quant: 18,  unit: "g",    icon: `<div class="nutri-icon icon-blue"><i class="fa-solid fa-dumbbell"></i></div>` },
    { nutrName: "Carbohydrates",  quant: 50,  unit: "g",    icon: `<div class="nutri-icon icon-yellow"><i class="fa-solid fa-wheat-awn"></i></div>` },
    { nutrName: "Fat",            quant: 20,  unit: "g",    icon: `<div class="nutri-icon icon-red"><i class="fa-solid fa-droplet"></i></div>` },
    { nutrName: "Fiber",          quant: 3,   unit: "g",    icon: `<div class="nutri-icon icon-green"><i class="fa-solid fa-seedling"></i></div>` },
    { nutrName: "Sodium",         quant: 720, unit: "mg",   icon: `<div class="nutri-icon icon-pink"><i class="fa-solid fa-cube"></i></div>` }
  ],
  chefTips: [
    "Use fresh mozzarella for better melt",
    "Preheat pizza stone for crispy crust",
    "Brush crust with olive oil"
  ],
  prepTime: 15,
  cookTime: 15,
  servings: 4,
  hardeness: "Easy",
  type: "Italian",
  title: "Pepperoni Pizza",
  description: "Classic Italian pizza topped with melted cheese and crispy pepperoni.",
  reviews: 389,
  stars: 4.7,
  imgUrl: "./images/meal5.jpg"
},

/* =========================
   2️⃣ Blueberry Pie
========================= */
{
  ingreddients: [
    "Pie crust dough",
    "Fresh blueberries",
    "Sugar",
    "Cornstarch",
    "Butter",
    "Vanilla extract",
    "Egg wash"
  ],
  instructions: [
    "Preheat oven to 190°C",
    "Mix blueberries with sugar and cornstarch",
    "Fill crust with mixture",
    "Cover with lattice dough",
    "Brush with egg wash",
    "Bake for 40-45 minutes"
  ],
  nutrition: [
    { nutrName: "Calories",        quant: 380, unit: "kcal", icon: `<div class="nutri-icon icon-orange"><i class="fa-solid fa-fire"></i></div>` },
    { nutrName: "Protein",        quant: 5,   unit: "g",    icon: `<div class="nutri-icon icon-blue"><i class="fa-solid fa-dumbbell"></i></div>` },
    { nutrName: "Carbohydrates",  quant: 55,  unit: "g",    icon: `<div class="nutri-icon icon-yellow"><i class="fa-solid fa-wheat-awn"></i></div>` },
    { nutrName: "Fat",            quant: 15,  unit: "g",    icon: `<div class="nutri-icon icon-red"><i class="fa-solid fa-droplet"></i></div>` },
    { nutrName: "Fiber",          quant: 4,   unit: "g",    icon: `<div class="nutri-icon icon-green"><i class="fa-solid fa-seedling"></i></div>` },
    { nutrName: "Sugar",          quant: 28,  unit: "g",    icon: `<i class="fa-solid fa-candy-cane"></i>` }
  ],
  chefTips: [
    "Chill dough before baking",
    "Add lemon zest for brighter flavor",
    "Serve warm with vanilla ice cream"
  ],
  prepTime: 25,
  cookTime: 45,
  servings: 6,
  hardeness: "Intermediate",
  type: "Dessert",
  title: "Blueberry Pie",
  description: "Golden flaky crust filled with sweet juicy blueberry compote.",
  reviews: 210,
  stars: 4.8,
  imgUrl: "./images/meal1.jpg"
},

/* =========================
   3️⃣ Loaded Meat Pizza
========================= */
{
  ingreddients: [
    "Pizza dough",
    "Mozzarella cheese",
    "Tomato sauce",
    "Salami",
    "Ham",
    "Sausage",
    "Bell peppers",
    "Mustard sauce"
  ],
  instructions: [
    "Spread sauce over dough",
    "Add cheese generously",
    "Top with meats and veggies",
    "Bake at 220°C for 15 minutes",
    "Slice and serve"
  ],
  nutrition: [
    { nutrName: "Calories",        quant: 520, unit: "kcal", icon: `<div class="nutri-icon icon-orange"><i class="fa-solid fa-fire"></i></div>` },
    { nutrName: "Protein",        quant: 25,  unit: "g",    icon: `<div class="nutri-icon icon-blue"><i class="fa-solid fa-dumbbell"></i></div>` },
    { nutrName: "Carbohydrates",  quant: 48,  unit: "g",    icon: `<div class="nutri-icon icon-yellow"><i class="fa-solid fa-wheat-awn"></i></div>` },
    { nutrName: "Fat",            quant: 28,  unit: "g",    icon: `<div class="nutri-icon icon-red"><i class="fa-solid fa-droplet"></i></div>` },
    { nutrName: "Fiber",          quant: 3,   unit: "g",    icon: `<div class="nutri-icon icon-green"><i class="fa-solid fa-seedling"></i></div>` },
    { nutrName: "Sodium",         quant: 900, unit: "mg",   icon: `<div class="nutri-icon icon-pink"><i class="fa-solid fa-cube"></i></div>` }
  ],
  chefTips: [
    "Cook sausage slightly before baking",
    "Avoid overloading toppings",
    "Add chili flakes for spice"
  ],
  prepTime: 20,
  cookTime: 15,
  servings: 4,
  hardeness: "Medium",
  type: "Italian",
  title: "Loaded Meat Pizza",
  description: "Hearty pizza stacked with ham, sausage, salami and bold flavors.",
  reviews: 156,
  stars: 4.6,
  imgUrl: "./images/meal2.jpg"
},

/* =========================
   4️⃣ Sausage & Potato Bites
========================= */
{
  ingreddients: [
    "Mini potatoes",
    "Smoked sausages",
    "Olive oil",
    "Salt",
    "Black pepper",
    "Green onions",
    "Garlic butter"
  ],
  instructions: [
    "Boil potatoes until soft",
    "Slice sausages",
    "Pan fry both until crispy",
    "Season well",
    "Serve with toothpicks"
  ],
  nutrition: [
    { nutrName: "Calories",        quant: 330, unit: "kcal", icon: `<div class="nutri-icon icon-orange"><i class="fa-solid fa-fire"></i></div>` },
    { nutrName: "Protein",        quant: 12,  unit: "g",    icon: `<div class="nutri-icon icon-blue"><i class="fa-solid fa-dumbbell"></i></div>` },
    { nutrName: "Carbohydrates",  quant: 28,  unit: "g",    icon: `<div class="nutri-icon icon-yellow"><i class="fa-solid fa-wheat-awn"></i></div>` },
    { nutrName: "Fat",            quant: 18,  unit: "g",    icon: `<div class="nutri-icon icon-red"><i class="fa-solid fa-droplet"></i></div>` },
    { nutrName: "Fiber",          quant: 3,   unit: "g",    icon: `<div class="nutri-icon icon-green"><i class="fa-solid fa-seedling"></i></div>` },
    { nutrName: "Sodium",         quant: 600, unit: "mg",   icon: `<div class="nutri-icon icon-pink"><i class="fa-solid fa-cube"></i></div>` }
  ],
  chefTips: [
    "Use baby potatoes for better texture",
    "Add paprika for smoky flavor",
    "Serve hot as party snacks"
  ],
  prepTime: 15,
  cookTime: 20,
  servings: 3,
  hardeness: "Easy",
  type: "Snack",
  title: "Sausage & Potato Bites",
  description: "Crispy potatoes with juicy sausage slices, perfect finger food.",
  reviews: 120,
  stars: 4.5,
  imgUrl: "./images/meal3.jpg"
},

/* =========================
   5️⃣ Beef Tacos
========================= */
{
  ingreddients: [
    "Corn tortillas",
    "Grilled beef slices",
    "Onions",
    "Cilantro",
    "Salsa",
    "Lime",
    "Salt"
  ],
  instructions: [
    "Warm tortillas",
    "Fill with grilled beef",
    "Top with onions and cilantro",
    "Add salsa",
    "Squeeze fresh lime",
    "Serve immediately"
  ],
  nutrition: [
    { nutrName: "Calories",        quant: 300, unit: "kcal", icon: `<div class="nutri-icon icon-orange"><i class="fa-solid fa-fire"></i></div>` },
    { nutrName: "Protein",        quant: 22,  unit: "g",    icon: `<div class="nutri-icon icon-blue"><i class="fa-solid fa-dumbbell"></i></div>` },
    { nutrName: "Carbohydrates",  quant: 28,  unit: "g",    icon: `<div class="nutri-icon icon-yellow"><i class="fa-solid fa-wheat-awn"></i></div>` },
    { nutrName: "Fat",            quant: 12,  unit: "g",    icon: `<div class="nutri-icon icon-red"><i class="fa-solid fa-droplet"></i></div>` },
    { nutrName: "Fiber",          quant: 4,   unit: "g",    icon: `<div class="nutri-icon icon-green"><i class="fa-solid fa-seedling"></i></div>` },
    { nutrName: "Sodium",         quant: 520, unit: "mg",   icon: `<div class="nutri-icon icon-pink"><i class="fa-solid fa-cube"></i></div>` }
  ],
  chefTips: [
    "Grill meat on high heat for char flavor",
    "Warm tortillas before serving",
    "Add avocado or guacamole"
  ],
  prepTime: 15,
  cookTime: 10,
  servings: 3,
  hardeness: "Easy",
  type: "Mexican",
  title: "Beef Tacos",
  description: "Authentic street-style tacos with juicy beef and fresh toppings.",
  reviews: 275,
  stars: 4.9,
  imgUrl: "./images/meal4.jpg"
}

];

// ===================== Elements =====================
var title = document.getElementById("title");
var mealHero = document.getElementById("mealHero");
var typeContainer = document.getElementById("typeContainer");

var ingredientsList = document.getElementById("ingredientsList");     
var instructionsList = document.getElementById("instructionsList");   
var nutritionTabPaneRow = document.getElementById("nutritionTabPaneRow"); 
var ChefTipsUL = document.getElementById("ChefTipsUL");               

var toggleAlert = document.getElementById("toggleAlert")
var tryRecipeBtn = document.getElementById("tryRecipeBtn");

// ===================== Utils =====================
function getRandomIndex(){
  return Math.floor(Math.random() * mealList.length);
}

function clearOldMeals(){
  ingredientsList.innerHTML = "";
  instructionsList.innerHTML = "";
  nutritionTabPaneRow.innerHTML = "";
  ChefTipsUL.innerHTML = "";
}
function showAlert(index){
    if(mealList[index].hardeness != "Easy"){
        toggleAlert.classList.replace("d-none" , "d-block")
    }else{
        toggleAlert.classList.replace("d-block" , "d-none")
    }
}

// ===================== Fillers =====================
function fillIngredients(index){
  var meal = mealList[index];
  ingredientsList.innerHTML = "";

  meal.ingreddients.forEach((ing, i) => {
    var li = document.createElement("li");
    li.className = "d-flex align-items-center p-3";
    li.innerHTML = `
      <p class="dark-orange-lay rounded-circle text-center d-flex align-items-center justify-content-center mx-4"
         style="width: 2.5rem; height: 2.5rem">
        ${i + 1}
      </p>
      <p class="m-0">${ing}</p>
    `;
    ingredientsList.append(li);
  });
}

function fillInstructions(index){
  var meal = mealList[index];
  instructionsList.innerHTML = "";

  meal.instructions.forEach((inst, i) => {
    var li = document.createElement("li");
    li.className = "d-flex align-items-center p-3";
    li.innerHTML = `
      <p class="dark-orange-lay rounded-5 text-center d-flex align-items-center justify-content-center mx-4"
         style="width: 2.5rem; height: 2.5rem">
        ${i + 1}
      </p>
      <p class="m-0">${inst}</p>
    `;
    instructionsList.append(li);
  });
}

function fillNutritions(index){
  var meal = mealList[index];
  nutritionTabPaneRow.innerHTML = "";

  meal.nutrition.forEach((nutr) => {
    var col = document.createElement("div");
    col.className = "col-12 col-md-6";

    var card = document.createElement("div");
    card.className = "nutrition-card";

    card.innerHTML = `
      <div class="nutrition-left">
        ${nutr.icon}
        <p class="nutri-name m-0">${nutr.nutrName}</p>
      </div>
      <p class="nutri-value m-0">${nutr.quant} <span>${nutr.unit}</span></p>
    `;

    col.append(card);
    nutritionTabPaneRow.append(col);
  });
}

function fillChefTips(index){
  var meal = mealList[index];
  ChefTipsUL.innerHTML = "";

  meal.chefTips.forEach((tip) => {
    var li = document.createElement("li");
    li.className = "chef-tip-item";
    li.innerHTML = `
      <span class="chef-tip-icon"><i class="fa-solid fa-check"></i></span>
      <p class="m-0">${tip}</p>
    `;
    ChefTipsUL.append(li);
  });
}

// ===================== Render =====================
function renderMeal(index){
  var meal = mealList[index];

  // image + overlay
  mealHero.innerHTML = `
    <img src="${meal.imgUrl}" alt="${meal.title}" class="meal-hero-img" />

    <div class="rating-badge">
      <i class="fa-solid fa-star"></i>
      <span class="rating-num">${meal.stars}</span>
      <span class="rating-count">(${meal.reviews} reviews)</span>
    </div>

    <div class="meal-overlay">
      <div class="overlay-item">
        <div class="overlay-ico orange h1"><i class="fa-solid fa-clock"></i></div>
        <div class="overlay-txt">
          <p class="label h2">Prep Time</p>
          <p class="value h2">${meal.prepTime} min</p>
        </div>
      </div>

      <div class="overlay-item">
        <div class="overlay-ico orange h1"><i class="fa-solid fa-fire-burner"></i></div>
        <div class="overlay-txt">
          <p class="label h2">Cook Time</p>
          <p class="value h2">${meal.cookTime} min</p>
        </div>
      </div>

      <div class="overlay-item">
        <div class="overlay-ico blue h1"><i class="fa-solid fa-users"></i></div>
        <div class="overlay-txt">
          <p class="label h2">Servings</p>
          <p class="value h2">${meal.servings} people</p>
        </div>
      </div>
    </div>
  `;

  // type pills
  typeContainer.innerHTML = `
    <span class="p-2 me-1 rounded-4 green-lay">${meal.hardeness}</span>
    <span class="blue-lay p-2 me-1 rounded-4">${meal.type}</span>
  `;

  // title + description
  title.innerHTML = `
    <p class="p-0 m-0 h1">${meal.title}</p>
    <p class="text-body-tertiary p-1 h5">${meal.description}</p>
  `;

  // fill lists
  clearOldMeals();
  fillIngredients(index);
  fillInstructions(index);
  fillNutritions(index);
  fillChefTips(index);
  showAlert(index)
}

// ===================== Init + Button =====================
renderMeal(getRandomIndex());

tryRecipeBtn.addEventListener("click", function(){
  renderMeal(getRandomIndex());
});
