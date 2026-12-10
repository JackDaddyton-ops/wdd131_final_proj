const recipeContainer = document.querySelector('#recipes');

const recipes = [
    {
        id: "bean-corn-tacos",
        name: "Bean and Corn Tacos",
        recipeYield: {
            quantity: 8,
            unit: "tacos"
        },
        recipeIngredients: [
            { quantity: 2, unit: "tablespoons", ingredientGroup: "For the beans", text: "avocado oil" },
            { quantity: 2, unit: "15-ounce cans", ingredientGroup: "For the beans", text: "pinto beans, drained and rinsed" },
            { quantity: 1, unit: "packet", ingredientGroup: "For the beans", text: "taco seasoning" },
            { quantity: 0.5, unit: null, ingredientGroup: "For the beans", text: "lime, juiced (optional)" },
            { quantity: null, unit: null, ingredientGroup: "For the beans", text: "cilantro, chopped (optional)" },

            { quantity: 1, unit: "15-ounce can", ingredientGroup: "For the corn salad", text: "corn" },
            { quantity: 1, unit: null, ingredientGroup: "For the corn salad", text: "small red onion, diced" },
            { quantity: 1, unit: null, ingredientGroup: "For the corn salad", text: "jalapeño, diced (optional)" },
            { quantity: 2, unit: "tablespoons", ingredientGroup: "For the corn salad", text: "cilantro, chopped" },
            { quantity: 0.5, unit: null, ingredientGroup: "For the corn salad", text: "lime, juiced" },
            { quantity: 0.5, unit: "teaspoon", ingredientGroup: "For the corn salad", text: "garlic salt" },
            { quantity: 1, unit: "tablespoon", ingredientGroup: "For the corn salad", text: "mayonnaise" },
            { quantity: 1, unit: "tablespoon", ingredientGroup: "For the corn salad", text: "plain unsweetened yogurt, dairy or non-dairy" },

            { quantity: 8, unit: null, ingredientGroup: "For the tacos", text: "corn tortillas, heated" },
            { quantity: 1, unit: "head", ingredientGroup: "For the tacos", text: "romaine, chopped" },
            { quantity: null, unit: null, ingredientGroup: "For the tacos", text: "pickled onions (optional, for serving)" },
            { quantity: null, unit: null, ingredientGroup: "For the tacos", text: "lime wedges, cilantro, and hot sauce (optional, for serving)" }
        ],
        recipeInstructions: [
            "If making the pickled onions, prepare them ahead of time and set aside.",
            "Heat the oil in a skillet and add the beans, taco seasoning, and 1/2 cup of water. Bring to a boil, lower the heat, and simmer for 10 minutes. If the beans start to dry out, add a little more water. Right before serving, add lime juice and a pinch of cilantro.",
            "Meanwhile, combine all the corn salad ingredients in a bowl and toss to combine. Taste and adjust the seasonings as needed. Set aside.",
            "To assemble, layer each warm tortilla with romaine, corn salad, beans, pickled onions, and more cilantro. Serve with lime wedges on the side."
        ]
    },
    {
        id: "chocolate-mug-cake",
        name: "Chocolate Mug Cake",
        recipeYield: {
            quantity: 1,
            unit: "portion"
        },
        recipeIngredients: [
            { quantity: 2, unit: "tablespoons", ingredientGroup: "Ingredients", text: "flour" },
            { quantity: 1, unit: "tablespoon", ingredientGroup: "Ingredients", text: "cocoa powder" },
            { quantity: 1, unit: "teaspoon", ingredientGroup: "Ingredients", text: "sugar" },
            { quantity: 0.125, unit: "teaspoon", ingredientGroup: "Ingredients", text: "baking powder" },
            { quantity: 1, unit: "tablespoon", ingredientGroup: "Ingredients", text: "applesauce or sour cream (add a bit more sugar if using sour cream)" },
            { quantity: 2, unit: "tablespoons", ingredientGroup: "Ingredients", text: "milk" },
            { quantity: null, unit: "dash", ingredientGroup: "Ingredients", text: "salt" },
            { quantity: 1.5, unit: "tablespoons", ingredientGroup: "Ingredients", text: "chocolate chips" },
            { quantity: 1, unit: "tablespoon", ingredientGroup: "Optional additions", text: "almonds and/or coconut" }
        ],
        recipeInstructions: [
            "Mix all ingredients together in a mug.",
            "Microwave for 65–75 seconds."
        ]
    },
    {
        id: "chocolate-mug-cake-bulk-mix",
        name: "Chocolate Mug Cake Bulk Mix",
        recipeYield: {
            quantity: 8,
            unit: "portions"
        },
        recipeIngredients: [
            { quantity: 1, unit: "cup", ingredientGroup: "For the bulk mix", text: "flour (50% whole grain and 50% white preferred)" },
            { quantity: 0.5, unit: "cup", ingredientGroup: "For the bulk mix", text: "cocoa powder" },
            { quantity: 3, unit: "tablespoons", ingredientGroup: "For the bulk mix", text: "sugar" },
            { quantity: 1, unit: "teaspoon", ingredientGroup: "For the bulk mix", text: "baking powder" },
            { quantity: 0.25, unit: "teaspoon", ingredientGroup: "For the bulk mix", text: "salt" },
            { quantity: 0.5, unit: "cup", ingredientGroup: "For the bulk mix", text: "shredded coconut" },
            { quantity: 0.5, unit: "cup", ingredientGroup: "For the bulk mix", text: "slivered almonds" },
            { quantity: 0.5, unit: "cup", ingredientGroup: "For the bulk mix", text: "chocolate chips" },
            { quantity: null, unit: null, ingredientGroup: "Optional serving", text: "vanilla ice cream" }
        ],
        recipeInstructions: [
            "Mix all bulk-mix ingredients together and store. The batch makes approximately 8 portions.",
            "To make ONE cake, put 1/4 cup prepared cake mix, 1 tablespoon applesauce or sour cream, and 2 tablespoons milk into a mug. These amounts are per cake, not for the whole batch.",
            "Alternatively, combine 1/4 cup prepared cake mix with 3 tablespoons eggnog instead of the applesauce or sour cream and milk.",
            "Mix well and microwave for 65–75 seconds.",
            "Serve with a bit of vanilla ice cream on top, if desired."
        ]
    },
    {
        id: "beef-and-broccoli",
        name: "Beef and Broccoli",
        recipeYield: {
            quantity: null,
            unit: null
        },
        recipeIngredients: [
            { quantity: [1, 2], unit: "lbs", ingredientGroup: "Ingredients", text: "lean steak, thinly sliced" },
            { quantity: 2, unit: "teaspoons", ingredientGroup: "Ingredients", text: "flour or cornstarch" },
            { quantity: [1, 2], unit: "bunches", ingredientGroup: "Ingredients", text: "broccoli, cut into 2-inch sections" },
            { quantity: 0.5, unit: "cup", ingredientGroup: "Ingredients", text: "soy sauce or coconut aminos" },
            { quantity: 3, unit: "cloves", ingredientGroup: "Ingredients", text: "garlic, minced" },
            { quantity: 1.5, unit: "teaspoons", ingredientGroup: "Ingredients", text: "fresh ginger, minced" },
            { quantity: 2, unit: "teaspoons", ingredientGroup: "Ingredients", text: "cornstarch" },
            { quantity: null, unit: null, ingredientGroup: "Ingredients", text: "salt and black pepper, to taste" },
            { quantity: [0.25, 0.5], unit: "cup", ingredientGroup: "Ingredients", text: "water" },
            { quantity: null, unit: null, ingredientGroup: "Ingredients", text: "oil for cooking" },
            { quantity: null, unit: null, ingredientGroup: "For serving", text: "brown or white rice" }
        ],
        recipeInstructions: [
            "In a medium bowl, combine the thinly sliced steak with the flour or cornstarch, salt, and pepper. Toss to coat.",
            "Heat a pan and drizzle with oil. For best results, cook the meat in batches: cover the bottom of the pan with slices, cook for 60–90 seconds, flip, and cook for another 60–90 seconds. Remove and repeat with the remaining meat. Alternatively, cook the steak before slicing, let rest for 5–10 minutes, then slice.",
            "When the steak is cooked, add 1/2 cup water to the pan to deglaze. Add the broccoli and cook until crisp-tender. Covering the pan lets the broccoli steam.",
            "While the broccoli cooks, combine the soy sauce or coconut aminos, garlic, ginger, cornstarch, and pepper to make the sauce.",
            "When the broccoli is cooked, add the meat back to the pan with the sauce. Cook until the sauce thickens.",
            "Serve over brown or white rice."
        ]
    },
    {
        id: "fajitas",
        name: "Fajitas",
        recipeYield: {
            quantity: null,
            unit: null
        },
        recipeIngredients: [
            { quantity: [1, 2], unit: "lbs", ingredientGroup: "Ingredients", text: "lean steak or chicken, thinly sliced" },
            { quantity: [1, 2], unit: null, ingredientGroup: "Ingredients", text: "red bell peppers, cut into strips" },
            { quantity: 1, unit: null, ingredientGroup: "Ingredients", text: "red onion, cut into strips" },
            { quantity: 2, unit: "teaspoons", ingredientGroup: "Ingredients", text: "flour or cornstarch" },
            { quantity: 0.5, unit: "cup", ingredientGroup: "Ingredients", text: "soy sauce or coconut aminos" },
            { quantity: 3, unit: "cloves", ingredientGroup: "Ingredients", text: "garlic, minced" },
            { quantity: [2, 3], unit: "teaspoons", ingredientGroup: "Ingredients", text: "cumin" },
            { quantity: [0.125, 0.25], unit: "teaspoon", ingredientGroup: "Ingredients", text: "cayenne" },
            { quantity: [2, 3], unit: "tablespoons", ingredientGroup: "Ingredients", text: "lime juice (usually the juice from one lime)" },
            { quantity: 2, unit: "teaspoons", ingredientGroup: "Ingredients", text: "cornstarch" },
            { quantity: null, unit: null, ingredientGroup: "Ingredients", text: "salt and black pepper, to taste" },
            { quantity: null, unit: null, ingredientGroup: "Ingredients", text: "oil for cooking" },
            { quantity: null, unit: null, ingredientGroup: "For serving", text: "corn or flour tortillas" },
            { quantity: null, unit: null, ingredientGroup: "Optional toppings", text: "cheese, avocado, sour cream, and hot sauce" }
        ],
        recipeInstructions: [
            "Heat a pan over medium-high heat and drizzle with oil. For best results, cook the meat in batches: cover the bottom of the pan with slices, cook for 60–90 seconds, flip, and cook for another 60–90 seconds. Remove and repeat. Continue cooking as needed until done; chicken should reach an internal temperature of 165°F.",
            "Alternatively, cook the meat before slicing, rest for 5–10 minutes, then slice.",
            "Make the sauce by combining the soy sauce or coconut aminos, lime juice, cumin, garlic, cayenne, and cornstarch.",
            "Remove the meat from the pan. Add a little more oil, then the onions. Cook for 4–5 minutes. Add the peppers and cook until just soft.",
            "Add the meat and sauce back to the pan with the cooked onions and peppers. Mix and heat until thickened.",
            "Serve with warmed tortillas and desired toppings."
        ]
    },
    {
        id: "homemade-pancakes",
        name: "Homemade Pancakes",
        recipeYield: {
            quantity: null,
            unit: null
        },
        recipeIngredients: [
            {
                quantity: 1,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "milk of your choice"
            },
            {
                quantity: 1,
                unit: null,
                ingredientGroup: "Ingredients",
                text: "egg"
            },
            {
                quantity: 1,
                unit: "tablespoon",
                ingredientGroup: "Ingredients",
                text: "sugar"
            },
            {
                quantity: 1,
                unit: "tablespoon",
                ingredientGroup: "Ingredients",
                text: "baking powder"
            },
            {
                quantity: 1,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "flour (half white and half whole grain preferred)"
            },
            {
                quantity: null,
                unit: "dash",
                ingredientGroup: "Ingredients",
                text: "salt"
            },
            {
                quantity: null,
                unit: null,
                ingredientGroup: "Optional additions",
                text: "fruit, such as blueberries or peaches, and nuts"
            }
        ],
        recipeInstructions: [
            "Mix all ingredients together in a bowl. Do not overmix.",
            "Preheat a lightly greased pan or griddle. When hot, pour in the batter and cook until the edges slightly brown and bubble. Flip and cook for a couple more minutes."
        ]
    },
    {
        id: "oat-blueberry-pancakes",
        name: "Oat Blueberry Pancakes",
        recipeYield: {
            quantity: 6,
            unit: "pancakes"
        },
        recipeIngredients: [
            {
                quantity: 1,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "rolled oats"
            },
            {
                quantity: 0.5,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "milk of choice"
            },
            {
                quantity: 1,
                unit: null,
                ingredientGroup: "Ingredients",
                text: "banana"
            },
            {
                quantity: 1,
                unit: "tablespoon",
                ingredientGroup: "Ingredients",
                text: "baking powder"
            },
            {
                quantity: 1,
                unit: "tablespoon",
                ingredientGroup: "Ingredients",
                text: "apple cider vinegar"
            },
            {
                quantity: 1,
                unit: "tablespoon",
                ingredientGroup: "Ingredients",
                text: "maple syrup"
            },
            {
                quantity: 1,
                unit: "teaspoon",
                ingredientGroup: "Ingredients",
                text: "vanilla extract"
            },
            {
                quantity: 0.5,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "blueberries, fresh or frozen"
            },
            {
                quantity: 0.25,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "almonds, sliced"
            },
            {
                quantity: 0.25,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "whole grain flour (optional if gluten-free pancakes are not needed; makes them a little fluffier)"
            },
            {
                quantity: null,
                unit: "dash",
                ingredientGroup: "Ingredients",
                text: "salt"
            }
        ],
        recipeInstructions: [
            "In a high-speed blender or food processor, add all ingredients except the blueberries and nuts. Blend until a thick batter remains, then fold in the blueberries and nuts.",
            "Preheat a lightly greased pan over medium heat. Once hot, pour the batter into the pan. Cook until the edges start to brown and bubble, then flip and cook for another minute or two. Cook over a lower heat than for normal pancakes; these need more time than you think."
        ]
    },
    {
        id: "chicken-curry",
        name: "Chicken Curry",
        recipeYield: {
            quantity: null,
            unit: null
        },
        recipeIngredients: [
            {
                quantity: 4,
                unit: "slices",
                ingredientGroup: "Ingredients",
                text: "bacon (or more, if preferred)"
            },
            {
                quantity: 0.25,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "chopped onion (the source family usually omits this for their kids)"
            },
            {
                quantity: 1,
                unit: "clove",
                ingredientGroup: "Ingredients",
                text: "garlic, minced"
            },
            {
                quantity: 2,
                unit: "tablespoons",
                ingredientGroup: "Ingredients",
                text: "flour"
            },
            {
                quantity: 1,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "water"
            },
            {
                quantity: 1,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "milk"
            },
            {
                quantity: 3,
                unit: "tablespoons",
                ingredientGroup: "Ingredients",
                text: "tomato paste"
            },
            {
                quantity: 0.5,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "applesauce"
            },
            {
                quantity: [3, 4],
                unit: "teaspoons",
                ingredientGroup: "Ingredients",
                text: "curry powder"
            },
            {
                quantity: 2,
                unit: "teaspoons",
                ingredientGroup: "Ingredients",
                text: "chicken bouillon"
            },
            {
                quantity: 0.5,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "sour cream"
            },
            {
                quantity: [1, 2],
                unit: "cups",
                ingredientGroup: "Ingredients",
                text: "cubed chicken (or more, if preferred)"
            },
            {
                quantity: null,
                unit: null,
                ingredientGroup: "For serving",
                text: "hot cooked rice"
            },
            {
                quantity: null,
                unit: null,
                ingredientGroup: "Optional condiments",
                text: "fried potatoes, raisins, toasted coconut, chutney, diced peppers, almonds, cashews"
            }
        ],
        recipeInstructions: [
            "Cook the bacon until crisp; drain, reserving 1 tablespoon of bacon drippings. If using pre-cooked bacon without enough drippings, add a bit of oil. Crumble the bacon and set aside.",
            "Cook the chicken and dice.",
            "Blend the flour into the drippings, then stir in the milk until the flour is well mixed, like a white sauce. Stir in the water, applesauce, tomato paste, curry powder, and bouillon.",
            "Cook and stir the sauce until thickened and starting to boil. Add the chicken, bacon, and sour cream right before serving. Stir until heated, but do not boil again.",
            "Serve over hot cooked rice with optional condiments, if desired."
        ]
    },
    {
        id: "sourdough-bread",
        name: "Sourdough Bread",
        recipeYield: {
            quantity: 1,
            unit: "loaf"
        },
        recipeIngredients: [
            {
                quantity: 20,
                unit: "g",
                ingredientGroup: "For the levain",
                text: "sourdough starter discard (approximately)"
            },
            {
                quantity: 50,
                unit: "g",
                ingredientGroup: "For the levain",
                text: "flour"
            },
            {
                quantity: 50,
                unit: "g",
                ingredientGroup: "For the levain",
                text: "water"
            },
            {
                quantity: 400,
                unit: "g",
                ingredientGroup: "For the dough",
                text: "warm water (70-80 F)"
            },
            {
                quantity: 500,
                unit: "g",
                ingredientGroup: "For the dough",
                text: "flour (60% whole grain and 40% white preferred; a little rye may be included)"
            },
            {
                quantity: 1,
                unit: "teaspoon",
                ingredientGroup: "For the dough",
                text: "salt (approximately)"
            },
            {
                quantity: null,
                unit: null,
                ingredientGroup: "Optional additions (choose a combination)",
                text: "sunflower seeds, flax seeds, pumpkin seeds, rolled oats, coconut, dates, Craisins, almonds, or other additions"
            },
            {
                quantity: 2,
                unit: "tablespoons",
                ingredientGroup: "Optional seed combination",
                text: "flax seed"
            },
            {
                quantity: 2,
                unit: "tablespoons",
                ingredientGroup: "Optional seed combination",
                text: "sunflower seeds"
            },
            {
                quantity: 2,
                unit: "tablespoons",
                ingredientGroup: "Optional seed combination",
                text: "pumpkin seeds"
            },
            {
                quantity: 1 / 3,
                unit: "cup",
                ingredientGroup: "Optional date and coconut combination",
                text: "dried dates, finely chopped"
            },
            {
                quantity: 1 / 3,
                unit: "cup",
                ingredientGroup: "Optional date and coconut combination",
                text: "coconut"
            },
            {
                quantity: 1 / 3,
                unit: "cup",
                ingredientGroup: "Optional date and coconut combination",
                text: "oats"
            },
            {
                quantity: 1,
                unit: "teaspoon",
                ingredientGroup: "Optional date and coconut combination",
                text: "cardamom"
            },
            {
                quantity: 1 / 3,
                unit: "cup",
                ingredientGroup: "Optional cranberry combination",
                text: "Craisins"
            },
            {
                quantity: 1 / 3,
                unit: "cup",
                ingredientGroup: "Optional cranberry combination",
                text: "rolled oats"
            },
            {
                quantity: 1 / 3,
                unit: "cup",
                ingredientGroup: "Optional cranberry combination",
                text: "slivered almonds"
            },
            {
                quantity: null,
                unit: null,
                ingredientGroup: "Optional cranberry combination",
                text: "cassia, if available"
            }
        ],
        recipeInstructions: [
            "Starter is the sourdough culture that you continually feed and discard. Levain is made with starter discard and used to make bread. Proofing means allowing dough to rise.",
            "To fold dough, grab one side in the bowl and stretch it up and over, rotate the bowl 90 degrees, and repeat until all four sides have been folded. After bulk proofing, shape the loaf; the source recommends watching a demonstration if needed.",
            "Starter maintenance: each day the starter is at room temperature, discard half and feed with equal parts flour and water. Discard can be used in recipes, refrigerated until enough accumulates, or thrown away. The source keeps a small starter and feeds it 1/8 cup water and 1/8 cup flour, with a 50/50 whole wheat and white flour blend.",
            "Two days before baking, remove the starter from the fridge in the morning. Discard half and feed it. That night, discard and feed again to reactivate it.",
            "One day before baking, in the morning, place approximately 20 g of starter discard in a bowl. Add 50 g flour and 50 g water to make the levain. Feed the remaining starter and refrigerate it if not baking again soon.",
            "That evening, when the levain is active and bubbly, add 400 g warm water and 500 g flour to the bowl with the levain. Mix well and let sit for 30-40 minutes.",
            "Mix in approximately 1 teaspoon salt and any optional additions. The optional combinations are alternatives, not a requirement to add every listed ingredient.",
            "Fold the dough every 30 minutes, for 3-4 rounds.",
            "Before bed, shape the loaf, put it in a bowl or banneton, place it in a plastic bag, and refrigerate.",
            "On baking day, preheat the oven to 450 F. If using a Dutch oven, place it in the oven to heat. Otherwise, use a baking sheet or preheated pizza stone.",
            "Dutch oven method: after the oven preheats, wait another 15 minutes. Carefully remove the Dutch oven and lower the dough into it using parchment paper. Cover and bake for 25 minutes. Remove the lid, lower the temperature to 400 F, and bake for another 15-20 minutes. Check the color after 15 minutes; look for a deep golden brown.",
            "Without a Dutch oven: place the dough on a baking sheet or preheated pizza stone, preferably on parchment paper. Bake at 450 F for 20 minutes, then lower to 400 F and bake for another 10-15 minutes, until deep golden brown.",
            "Let the bread cool before cutting. The shaped dough can stay in the fridge for up to 36-48 hours before baking."
        ]
    },
    {
        id: "sourdough-pizza-dough",
        name: "Sourdough Pizza Dough",
        recipeYield: {
            quantity: 2,
            unit: "pizza crusts"
        },
        recipeIngredients: [
            {
                quantity: 20,
                unit: "g",
                ingredientGroup: "Ingredients",
                text: "oil (olive oil preferred)"
            },
            {
                quantity: 100,
                unit: "g",
                ingredientGroup: "Ingredients",
                text: "sourdough levain"
            },
            {
                quantity: 380,
                unit: "g",
                ingredientGroup: "Ingredients",
                text: "warm water"
            },
            {
                quantity: 50,
                unit: "g",
                ingredientGroup: "Ingredients",
                text: "whole wheat flour (white flour may be substituted)"
            },
            {
                quantity: 450,
                unit: "g",
                ingredientGroup: "Ingredients",
                text: "white flour"
            },
            {
                quantity: 1,
                unit: "teaspoon",
                ingredientGroup: "Ingredients",
                text: "salt"
            }
        ],
        recipeInstructions: [
            "Prepare an active levain as described in the Sourdough Bread recipe, then measure out 100 g for this dough.",
            "Mix all ingredients together, then fold every 30 minutes for a couple of hours.",
            "The dough can be made at night and refrigerated in a covered bowl for up to 48 hours.",
            "When ready to bake, take the dough out and divide it in half. Using flour to prevent sticking, spread or roll out each half into a 12-14-inch pizza crust, depending on desired thickness.",
            "For a fairly thick crust, pre-bake the crust before putting on the toppings.",
            "Bake at 450-500 F. The source does not specify a baking time."
        ]
    },
    {
        id: "orange-rolls",
        name: "Orange Rolls",
        recipeYield: {
            quantity: null,
            unit: null
        },
        recipeIngredients: [
            {
                quantity: 1,
                unit: "bag",
                ingredientGroup: "Ingredients",
                text: "Rhodes rolls, frozen"
            },
            {
                quantity: 0.25,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "melted butter, kept separate for dipping"
            },
            {
                quantity: 0.5,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "sugar"
            },
            {
                quantity: 1,
                unit: null,
                ingredientGroup: "Ingredients",
                text: "orange, zest only"
            }
        ],
        recipeInstructions: [
            "Place the frozen Rhodes rolls in the fridge the night before baking.",
            "In the morning, when thawed, twist the rolls into knots.",
            "Grease a muffin pan.",
            "Mix the sugar and orange zest in a bowl.",
            "Dip each knot in butter, then the sugar mixture, and place in the pan.",
            "Spray plastic wrap with oil and cover the rolls.",
            "Let rise for 2-3 hours.",
            "Bake at 350 F for 15-20 minutes."
        ]
    },
    {
        id: "tuna-truc",
        name: "Tuna Truc",
        recipeYield: {
            quantity: null,
            unit: null
        },
        recipeIngredients: [
            {
                quantity: 1,
                unit: "6-oz can",
                ingredientGroup: "Ingredients",
                text: "tuna, drained (a can of chicken may be substituted)"
            },
            {
                quantity: 1,
                unit: "15-oz can",
                ingredientGroup: "Ingredients",
                text: "corn, drained"
            },
            {
                quantity: 1,
                unit: "12-oz bag",
                ingredientGroup: "Ingredients",
                text: "pasta (penne preferred)"
            },
            {
                quantity: 1,
                unit: "teaspoon",
                ingredientGroup: "Ingredients",
                text: "garlic powder"
            },
            {
                quantity: 2 / 3,
                unit: "cup",
                ingredientGroup: "Ingredients",
                text: "mayonnaise"
            },
            {
                quantity: 1,
                unit: "tablespoon",
                ingredientGroup: "Ingredients",
                text: "Dijon mustard"
            },
            {
                quantity: null,
                unit: null,
                ingredientGroup: "Ingredients",
                text: "salt and black pepper"
            },
            {
                quantity: [1, 2],
                unit: null,
                ingredientGroup: "Ingredients",
                text: "fresh tomatoes"
            }
        ],
        recipeInstructions: [
            "Cook and drain the pasta.",
            "Drain the tuna and corn and add them to the pasta.",
            "In a small bowl, mix the mayonnaise, mustard, garlic powder, salt, and pepper. Stir into the pasta.",
            "Dice the tomatoes and add to the pasta before serving.",
            "For fresher leftovers, add the tomatoes to individual plates when serving rather than mixing them into the whole bowl. Tomatoes mixed into refrigerated leftovers can become soggy."
        ]
    }
];

function searchRecipes(list, query) {
    const keyword = query.toLowerCase();
    function searchCallback(recipe) {
        return (
            recipe.name.toLowerCase().includes(keyword) ||
            recipe.recipeInstructions.some(
                instruction => instruction.toLowerCase().includes(keyword)
            ) ||
            recipe.recipeIngredients.some((ingredient) => ingredient.text.toLowerCase().includes(keyword))
        );
    }
    return list.filter(searchCallback);
}

function getInput() {
    let searchInput = document.querySelector('#search input[type="text"]').value;
    let result = searchRecipes(recipes, searchInput)
    console.log(searchInput)
    console.log(result)

    //apply html
    document.querySelector('#recipes').innerHTML = htmlTemplate(result);


}

function htmlTemplate(filteredList) {
    let totalTemplate = ``
    for (let recipe of filteredList) {
        totalTemplate += firstTemplate(recipe);
    }
    return totalTemplate;
}

function firstTemplate(recipe) {

    // Get each group name once.
    const groupNames = [
        ...new Set(
            recipe.recipeIngredients.map(
                ingredient => ingredient.ingredientGroup
            )
        )
    ];
    // Build one named list for each group.
    const iListList = groupNames.map(groupName => {
        // Get only ingredients belonging to this group.
        const groupIngredients = recipe.recipeIngredients.filter(
            ingredient => ingredient.ingredientGroup === groupName
        );

        // Turn those ingredients into list items.
        const ingredientsHTML = groupIngredients.map(ingredient => {
            const quantity = Array.isArray(ingredient.quantity)
                ? ingredient.quantity.map(
                    number => number.toFixed(2)
                ).join("–")
                : ingredient.quantity == null
                    ? ""
                    : ingredient.quantity.toFixed(2);

            return `
			<li class="ingredient">
				<label>
					<input type="checkbox">
					${quantity}
					${ingredient.unit ?? ""}
					${ingredient.text}
				</label>
			</li>
		`;
        }).join("");

        // Put the group name above its ingredient list.
        return `
		<figure class="ingredient-list-box">
			<figcaption>${groupName}</figcaption>

			<ul class="ingredient-list">
				${ingredientsHTML}
			</ul>
		</figure>
	`;
    }).join("");

    const directions = recipe.recipeInstructions.map(
        instruction => `<p>${instruction}</p>`
    ).join("");

    let yeild = `<section class="quantity">
                    <p>makes</p>
                    <input type="number" min="1" step="1" value="${recipe.recipeYield.quantity}" onchange="changeYield(this, '${recipe.id}')" >
                    <p>${recipe.recipeYield.unit}</p>
                </section>`;
    if (recipe.recipeYield.quantity === null) {
        yeild = ``
    }

    return `<section class="recipe-card">
                <h2>${recipe.name}</h2>
                ${yeild}
                ${iListList}
                <figure>
                    <figcaption>Directions</figcaption>
                    ${directions}
                </figure>
                <p>Recipe by Brother Thompson</p>
            </section>`
}

//dectect button click and get search input
document.querySelector('#search-submit').addEventListener('click', getInput);

///
function changeYield(input, recipeId) {
    const recipe = recipes.find(recipe => recipe.id === recipeId);
    const newYield = input.valueAsNumber;

    if (
        !recipe ||
        !Number.isFinite(newYield) ||
        newYield <= 0 ||
        !recipe.recipeYield.quantity
    ) {
        return;
    }

    const multiplier = newYield / recipe.recipeYield.quantity;

    // Make a separate copy just for displaying.
    const displayRecipe = structuredClone(recipe);

    displayRecipe.recipeIngredients =
        displayRecipe.recipeIngredients.map(ingredient => {
            if (ingredient.quantity == null) {
                return ingredient;
            }

            let newQuantity;

            if (Array.isArray(ingredient.quantity)) {
                newQuantity = ingredient.quantity.map(
                    number => number * multiplier
                );
            } else {
                newQuantity = ingredient.quantity * multiplier;
            }

            return {
                ...ingredient,
                quantity: newQuantity
            };
        });

    displayRecipe.recipeYield.quantity = newYield;

    const card = input.closest(".recipe-card");
    card.outerHTML = firstTemplate(displayRecipe);
}

function main() {
    let randomInt = Math.floor(Math.random() * recipes.length);
    let recipe = recipes[randomInt]

    document.querySelector('#recipes').innerHTML = firstTemplate(recipe);
    console.log("The length of recipes:")
}

main();