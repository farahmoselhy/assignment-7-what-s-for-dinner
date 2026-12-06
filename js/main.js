// Each meal is an object. All meals are stored inside one array.

var recipes = [
    {
        name: "Classic Beef Burger",
        description: "Juicy homemade burger with all the fixings",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1100",
        rating: "4.6",
        reviews: "(421 reviews)",
        difficulty: "Easy",
        category: "American",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        warning: "",
        ingredients: [
            "500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese",
            "Lettuce leaves", "Tomato slices", "Red onion, sliced",
            "Pickles", "Burger sauce or condiments"
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble the burgers with lettuce, tomato, onion, pickles and sauce."
        ],
        nutrition: {
            Calories: "650 kcal", Protein: "38g", Carbohydrates: "42g",
            Fat: "35g", Fiber: "2g", Sodium: "920mg"
        },
        tips: [
            "Don't press down on burgers while cooking - keeps them juicy.",
            "Make an indent in the center to prevent the burger from puffing up.",
            "Let patties rest for 2-3 minutes before serving.",
            "Toast buns for better texture and flavor."
        ]
    },
    {
        name: "Creamy Alfredo Pasta",
        description: "Rich and creamy pasta with parmesan cheese",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=1100",
        rating: "4.8",
        reviews: "(356 reviews)",
        difficulty: "Easy",
        category: "Italian",
        prepTime: "10 min",
        cookTime: "20 min",
        servings: "3 people",
        warning: "",
        ingredients: [
            "300g fettuccine pasta", "2 tablespoons butter", "3 cloves minced garlic",
            "1 cup heavy cream", "1 cup parmesan cheese", "Salt and black pepper",
            "Fresh parsley"
        ],
        instructions: [
            "Boil pasta in salted water according to package instructions.",
            "Melt butter in a large pan over medium heat.",
            "Add garlic and cook until fragrant.",
            "Pour in heavy cream and stir gently.",
            "Add parmesan cheese and mix until creamy.",
            "Add cooked pasta and toss until well coated.",
            "Season and garnish with parsley."
        ],
        nutrition: {
            Calories: "580 kcal", Protein: "19g", Carbohydrates: "65g",
            Fat: "28g", Fiber: "3g", Sodium: "640mg"
        },
        tips: [
            "Save some pasta water to adjust the sauce consistency.",
            "Use freshly grated parmesan for better flavor.",
            "Avoid boiling the cream too strongly.",
            "Serve immediately while the sauce is creamy."
        ]
    },
    {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1100",
        rating: "4.9",
        reviews: "(512 reviews)",
        difficulty: "Medium",
        category: "Italian",
        prepTime: "20 min",
        cookTime: "15 min",
        servings: "2 people",
        warning: "",
        ingredients: [
            "2 pizza dough balls", "1/2 cup tomato sauce", "200g mozzarella cheese",
            "Fresh basil leaves", "2 tablespoons olive oil", "Salt and black pepper",
            "1 teaspoon dried oregano"
        ],
        instructions: [
            "Preheat the oven to 220°C.",
            "Roll out the pizza dough into a round shape.",
            "Spread tomato sauce evenly over the dough.",
            "Add mozzarella cheese and dried oregano.",
            "Bake for 12-15 minutes until golden.",
            "Add fresh basil leaves and olive oil before serving."
        ],
        nutrition: {
            Calories: "520 kcal", Protein: "22g", Carbohydrates: "58g",
            Fat: "21g", Fiber: "3g", Sodium: "780mg"
        },
        tips: [
            "Preheat your oven before baking.",
            "Don't add too much tomato sauce.",
            "Use fresh mozzarella for the best result.",
            "Add basil after baking to keep it fresh."
        ]
    },
    {
        name: "Chicken Shawarma",
        description: "Flavorful Middle Eastern chicken with garlic sauce",
        image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=1100",
        rating: "4.7",
        reviews: "(289 reviews)",
        difficulty: "Medium",
        category: "Middle Eastern",
        prepTime: "20 min",
        cookTime: "25 min",
        servings: "4 people",
        warning: "",
        ingredients: [
            "500g boneless chicken thighs", "3 tablespoons yogurt", "2 tablespoons olive oil",
            "2 cloves garlic", "1 teaspoon paprika", "1 teaspoon cumin",
            "1/2 teaspoon turmeric", "Salt and pepper", "Pita bread and garlic sauce"
        ],
        instructions: [
            "Slice chicken into thin strips.",
            "Mix yogurt, olive oil, garlic and spices.",
            "Add chicken and coat with the marinade.",
            "Cover and refrigerate for at least 30 minutes.",
            "Heat a pan over medium-high heat.",
            "Cook chicken until golden and fully cooked.",
            "Serve in pita bread with garlic sauce."
        ],
        nutrition: {
            Calories: "430 kcal", Protein: "35g", Carbohydrates: "32g",
            Fat: "18g", Fiber: "2g", Sodium: "720mg"
        },
        tips: [
            "Marinate the chicken overnight for deeper flavor.",
            "Use chicken thighs to keep the meat juicy.",
            "Cook in batches to avoid overcrowding the pan.",
            "Serve with fresh vegetables."
        ]
    },
    {
        name: "Chicken Fried Rice",
        description: "Quick and delicious fried rice with chicken and vegetables",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1100",
        rating: "4.5",
        reviews: "(198 reviews)",
        difficulty: "Easy",
        category: "Asian",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "3 people",
        warning: "",
        ingredients: [
            "2 cups cooked rice", "200g chicken breast", "2 eggs", "1/2 cup carrots",
            "1/2 cup peas", "2 tablespoons soy sauce", "2 cloves garlic",
            "2 tablespoons vegetable oil", "Green onions"
        ],
        instructions: [
            "Cut chicken into small pieces.",
            "Heat oil in a large pan.",
            "Cook chicken until fully done and set aside.",
            "Scramble the eggs in the same pan.",
            "Add garlic, carrots and peas.",
            "Add cooked rice and chicken.",
            "Pour soy sauce and stir everything together.",
            "Garnish with green onions."
        ],
        nutrition: {
            Calories: "450 kcal", Protein: "28g", Carbohydrates: "55g",
            Fat: "12g", Fiber: "4g", Sodium: "850mg"
        },
        tips: [
            "Use cold leftover rice for the best texture.",
            "Prepare all ingredients before cooking.",
            "Cook on high heat for better flavor.",
            "Don't add too much soy sauce."
        ]
    },
    {
        name: "Classic Lasagna",
        description: "Layers of pasta, meat sauce and creamy cheese",
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=1100",
        rating: "4.9",
        reviews: "(467 reviews)",
        difficulty: "Hard",
        category: "Italian",
        prepTime: "40 min",
        cookTime: "60 min",
        servings: "6 people",
        warning: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
        ingredients: [
            "12 lasagna sheets", "500g ground beef", "2 cups tomato sauce",
            "1 chopped onion", "2 cloves garlic", "2 cups mozzarella cheese",
            "1 cup ricotta cheese", "1/2 cup parmesan cheese", "Salt and pepper"
        ],
        instructions: [
            "Preheat the oven to 180°C.",
            "Cook onion and garlic in a large pan.",
            "Add ground beef and cook until browned.",
            "Add tomato sauce and simmer for 15 minutes.",
            "Prepare the cheese mixture.",
            "Layer pasta sheets, meat sauce and cheese in a baking dish.",
            "Repeat the layers and finish with mozzarella.",
            "Bake for 45 minutes until golden.",
            "Let it rest before slicing and serving."
        ],
        nutrition: {
            Calories: "720 kcal", Protein: "42g", Carbohydrates: "58g",
            Fat: "34g", Fiber: "4g", Sodium: "1050mg"
        },
        tips: [
            "Let the lasagna rest for 10-15 minutes before cutting.",
            "Don't skip the resting time.",
            "Cover with foil during the first part of baking.",
            "Use freshly grated cheese for better flavor."
        ]
    },
    {
        name: "Greek Salad",
        description: "Fresh Mediterranean salad with feta cheese and olives",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1100",
        rating: "4.6",
        reviews: "(176 reviews)",
        difficulty: "Easy",
        category: "Greek",
        prepTime: "15 min",
        cookTime: "0 min",
        servings: "2 people",
        warning: "",
        ingredients: [
            "2 large tomatoes", "1 cucumber", "1 red onion", "1 green bell pepper",
            "100g feta cheese", "1/2 cup black olives", "2 tablespoons olive oil",
            "1 tablespoon lemon juice", "Dried oregano"
        ],
        instructions: [
            "Wash all vegetables thoroughly.",
            "Cut tomatoes and cucumber into chunks.",
            "Slice the red onion and green pepper.",
            "Combine vegetables in a large bowl.",
            "Add olives and feta cheese.",
            "Mix olive oil, lemon juice and oregano.",
            "Pour dressing over the salad and serve."
        ],
        nutrition: {
            Calories: "280 kcal", Protein: "9g", Carbohydrates: "18g",
            Fat: "20g", Fiber: "5g", Sodium: "620mg"
        },
        tips: [
            "Use ripe fresh tomatoes for the best taste.",
            "Add feta cheese just before serving.",
            "Use good quality olive oil.",
            "Keep vegetables refrigerated before preparation."
        ]
    },
    {
        name: "Chicken Tacos",
        description: "Mexican-style tacos with seasoned chicken and fresh toppings",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1100",
        rating: "4.8",
        reviews: "(324 reviews)",
        difficulty: "Easy",
        category: "Mexican",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        warning: "",
        ingredients: [
            "400g chicken breast", "8 small tortillas", "1 teaspoon paprika",
            "1 teaspoon cumin", "1/2 teaspoon chili powder", "1 cup shredded lettuce",
            "1 tomato", "1/2 cup shredded cheese", "Sour cream", "Lime juice"
        ],
        instructions: [
            "Cut chicken into small strips.",
            "Season chicken with paprika, cumin and chili powder.",
            "Heat oil in a pan over medium heat.",
            "Cook chicken until fully cooked.",
            "Warm tortillas in a separate pan.",
            "Fill tortillas with chicken.",
            "Add lettuce, tomato and cheese.",
            "Finish with sour cream and lime juice."
        ],
        nutrition: {
            Calories: "390 kcal", Protein: "30g", Carbohydrates: "38g",
            Fat: "13g", Fiber: "4g", Sodium: "690mg"
        },
        tips: [
            "Warm tortillas before assembling.",
            "Don't overfill the tacos.",
            "Add fresh lime juice for extra flavor.",
            "Prepare toppings before cooking the chicken."
        ]
    },
    {
        name: "Chocolate Brownies",
        description: "Rich, fudgy chocolate brownies with a crispy top",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1100",
        rating: "4.9",
        reviews: "(603 reviews)",
        difficulty: "Medium",
        category: "Dessert",
        prepTime: "15 min",
        cookTime: "30 min",
        servings: "8 people",
        warning: "",
        ingredients: [
            "200g dark chocolate", "150g butter", "1 cup sugar", "2 eggs",
            "1 teaspoon vanilla extract", "3/4 cup flour", "1/4 cup cocoa powder",
            "A pinch of salt", "Chocolate chips"
        ],
        instructions: [
            "Preheat the oven to 180°C.",
            "Melt chocolate and butter together.",
            "Add sugar and mix well.",
            "Add eggs and vanilla extract.",
            "Fold in flour, cocoa powder and salt.",
            "Pour the mixture into a lined baking pan.",
            "Add chocolate chips on top.",
            "Bake for 25-30 minutes.",
            "Allow brownies to cool before cutting."
        ],
        nutrition: {
            Calories: "320 kcal", Protein: "5g", Carbohydrates: "38g",
            Fat: "18g", Fiber: "3g", Sodium: "140mg"
        },
        tips: [
            "Don't overmix the batter.",
            "Avoid overbaking to keep brownies fudgy.",
            "Use good quality dark chocolate.",
            "Allow brownies to cool before slicing."
        ]
    },
    {
        name: "Creamy Chicken Soup",
        description: "Warm and comforting chicken soup with fresh vegetables",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1100",
        rating: "4.7",
        reviews: "(241 reviews)",
        difficulty: "Easy",
        category: "Comfort Food",
        prepTime: "15 min",
        cookTime: "30 min",
        servings: "4 people",
        warning: "",
        ingredients: [
            "300g chicken breast", "1 chopped onion", "2 carrots", "2 celery sticks",
            "3 cups chicken broth", "1 cup cooking cream", "2 tablespoons butter",
            "2 tablespoons flour", "Salt and pepper", "Fresh parsley"
        ],
        instructions: [
            "Boil chicken in chicken broth until fully cooked.",
            "Remove chicken and shred it into small pieces.",
            "Melt butter in a separate pot.",
            "Add onion, carrots and celery.",
            "Stir in flour and cook for one minute.",
            "Gradually add chicken broth while stirring.",
            "Add shredded chicken and cooking cream.",
            "Simmer until the soup thickens.",
            "Season and garnish with parsley."
        ],
        nutrition: {
            Calories: "340 kcal", Protein: "27g", Carbohydrates: "19g",
            Fat: "17g", Fiber: "3g", Sodium: "760mg"
        },
        tips: [
            "Use homemade chicken broth for better flavor.",
            "Add cream gradually while stirring.",
            "Don't boil the soup strongly after adding cream.",
            "Serve hot with toasted bread."
        ]
    }
];

var currentRecipe = recipes[0];
var currentRecipeIndex = 0;
var activeTab = "ingredients";


function displayRecipe(recipe) {
    currentRecipe = recipe;

    document.getElementById("recipeImage").src = recipe.image;
    document.getElementById("recipeImage").alt = recipe.name;
    document.getElementById("rating").textContent = recipe.rating;
    document.getElementById("reviews").textContent = recipe.reviews;
    document.getElementById("difficulty").textContent = recipe.difficulty;
    document.getElementById("category").textContent = recipe.category;
    document.getElementById("recipeName").textContent = recipe.name;
    document.getElementById("recipeDescription").textContent = recipe.description;
    document.getElementById("prepTime").textContent = recipe.prepTime;
    document.getElementById("cookTime").textContent = recipe.cookTime;
    document.getElementById("servings").textContent = recipe.servings;

    var warningBox = document.getElementById("warningBox");

    if (recipe.warning !== "") {
        warningBox.classList.remove("d-none");
        document.getElementById("warningText").textContent = recipe.warning;
    } else {
        warningBox.classList.add("d-none");
    }


    setActiveTab("ingredients");
    displayTab("ingredients", recipe);
}


function displayTab(tabName, recipe) {
    var tabContent = document.getElementById("tabContent");
    var content = "";

    if (tabName === "ingredients") {
        content = '<ul class="ingredients-list">';

        for (var i = 0; i < recipe.ingredients.length; i++) {
            content += `
                <li>
                    <span class="ingredient-number">${i + 1}</span>
                    <span>${recipe.ingredients[i]}</span>
                </li>
            `;
        }

        content += "</ul>";
    }

    else if (tabName === "instructions") {
        content = '<ul class="instructions-list">';

        for (var i = 0; i < recipe.instructions.length; i++) {
            content += `
                <li>
                    <span class="instruction-number">${i + 1}</span>
                    <span>${recipe.instructions[i]}</span>
                </li>
            `;
        }

        content += "</ul>";
    }

    else if (tabName === "nutrition") {
        var nutritionNames = Object.keys(recipe.nutrition);

        var nutritionIcons = [
            "fa-fire-flame-curved",
            "fa-dumbbell",
            "fa-wheat-awn",
            "fa-droplet",
            "fa-seedling",
            "fa-cube"
        ];

        var nutritionClasses = [
            "calories", "protein", "carbs", "fat", "fiber", "sodium"
        ];

        content = '<div class="nutrition-grid">';

        for (var i = 0; i < nutritionNames.length; i++) {
            var nutritionName = nutritionNames[i];

            content += `
                <div class="nutrition-item">
                    <div class="nutrition-label">
                        <span class="nutrition-icon ${nutritionClasses[i]}">
                            <i class="fa-solid ${nutritionIcons[i]}"></i>
                        </span>
                        <span>${nutritionName}</span>
                    </div>
                    <strong>${recipe.nutrition[nutritionName]}</strong>
                </div>
            `;
        }

        content += "</div>";
    }

    else if (tabName === "tips") {
        content = '<ul class="tips-list">';

        for (var i = 0; i < recipe.tips.length; i++) {
            content += `
                <li>
                    <i class="fa-solid fa-circle-check"></i>
                    <span>${recipe.tips[i]}</span>
                </li>
            `;
        }

        content += "</ul>";
    }

    tabContent.innerHTML = content;
}


function setActiveTab(tabName) {
    activeTab = tabName;

    var tabButtons = document.querySelectorAll(".recipe-tab");

    tabButtons.forEach(function(button) {
        button.classList.remove("active");

        if (button.getAttribute("data-tab") === tabName) {
            button.classList.add("active");
        }
    });
}


function getRandomRecipe() {
    if (recipes.length < 2) {
        displayRecipe(recipes[0]);
        return;
    }

    var randomIndex = currentRecipeIndex;


    while (randomIndex === currentRecipeIndex) {
        randomIndex = Math.floor(Math.random() * recipes.length);
    }

    currentRecipeIndex = randomIndex;
    displayRecipe(recipes[currentRecipeIndex]);
}


var tabButtons = document.querySelectorAll(".recipe-tab");

tabButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        var selectedTab = button.getAttribute("data-tab");

        setActiveTab(selectedTab);
        displayTab(selectedTab, currentRecipe);
    });
});


document.getElementById("randomBtn").addEventListener("click", function() {
    getRandomRecipe();
});


displayRecipe(recipes[0]);

